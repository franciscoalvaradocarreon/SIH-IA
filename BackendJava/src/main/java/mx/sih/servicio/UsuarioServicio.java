package mx.sih.servicio;

import java.io.IOException;
import mx.sih.excepcion.NegocioExcepcion;
import mx.sih.modelo.dto.*;
import mx.sih.modelo.entidad.Escuela;
import mx.sih.modelo.entidad.Rol;
import mx.sih.modelo.entidad.Usuario;
import mx.sih.modelo.entidad.UsuarioEscuelaRol;
import mx.sih.repositorio.EscuelaRepositorio;
import mx.sih.repositorio.RolRepositorio;
import mx.sih.repositorio.UsuarioEscuelaRolRepositorio;
import mx.sih.repositorio.UsuarioRepositorio;
import mx.sih.seguridad.PoliticaPassword;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Administración de usuarios.
 *
 * POLÍTICA DE ACCESO
 *   · Los usuarios son GLOBALES: se gestionan como una operación de plataforma.
 *   · Solo los ADMIN pueden crear/modificar/eliminar (ver @PreAuthorize en
 *     UsuarioControlador).
 *   · Un ADMIN puede ver y modificar usuarios de CUALQUIER escuela.
 *
 * REGLAS DE ASIGNACIONES
 *   · Un usuario puede tener roles en VARIAS escuelas.
 *   · En cada escuela, solo UN rol (no puede tener dos roles en la misma).
 *   · El rol puede ser distinto en cada escuela.
 *
 * DEFENSAS QUE SE MANTIENEN
 *   · Anti auto-escalada: un ADMIN no puede cambiarse a sí mismo los roles.
 *   · Anti auto-desactivación: no puede desactivar su propia cuenta.
 *   · Anti auto-eliminación: no puede eliminarse a sí mismo.
 *   · Contraseña obligatoria al crear y longitud mínima.
 */
@Service
public class UsuarioServicio {

    private static final Logger logger = LoggerFactory.getLogger(UsuarioServicio.class);

    /**
     * Aviso que se devuelve cuando la foto no se pudo procesar pero el usuario SI se guardo.
     *
     * <p>La foto es un campo opcional: que el archivo venga corrupto (una descarga cortada, un
     * archivo renombrado) no debe tirar el alta completa (hallazgo H-04 de QA).
     */
    private static final String AVISO_FOTO =
            "El usuario se guardó correctamente, pero la imagen no se pudo procesar. "
            + "Verifica que sea un archivo JPG, PNG o GIF válido y vuelve a subirla.";

    private final UsuarioRepositorio usuarioRepositorio;
    private final UsuarioEscuelaRolRepositorio usuarioEscuelaRolRepositorio;
    private final EscuelaRepositorio escuelaRepositorio;
    private final RolRepositorio rolRepositorio;
    private final PasswordEncoder passwordEncoder;
    private final ArchivoServicio archivoServicio;

    public UsuarioServicio(UsuarioRepositorio usuarioRepositorio,
                           UsuarioEscuelaRolRepositorio usuarioEscuelaRolRepositorio,
                           EscuelaRepositorio escuelaRepositorio,
                           RolRepositorio rolRepositorio,
                           PasswordEncoder passwordEncoder,
                           ArchivoServicio archivoServicio) {
        this.usuarioRepositorio = usuarioRepositorio;
        this.usuarioEscuelaRolRepositorio = usuarioEscuelaRolRepositorio;
        this.escuelaRepositorio = escuelaRepositorio;
        this.rolRepositorio = rolRepositorio;
        this.passwordEncoder = passwordEncoder;
        this.archivoServicio = archivoServicio;
    }

    // ============================================================
    // Contexto de seguridad
    // ============================================================

    private Long getUsuarioAutenticadoId() {
        Authentication autenticacion = SecurityContextHolder.getContext().getAuthentication();
        if (autenticacion != null && autenticacion.getPrincipal() instanceof ClaimsUsuario claims) {
            return claims.usuarioId();
        }
        return null;
    }

    private Usuario obtenerUsuarioOError(Long usuarioId) {
        return usuarioRepositorio.findById(usuarioId)
                .orElseThrow(() -> new NegocioExcepcion("usuario_no_encontrado",
                        "Usuario no encontrado con ID: " + usuarioId));
    }

    // ============================================================
    // Consultas
    // ============================================================

    public Page<UsuarioDTO> listarUsuarios(Pageable pageable, String busqueda) {
        String busquedaNormalizada = (busqueda == null) ? "" : busqueda.trim();
        Page<Usuario> pagina = usuarioRepositorio.buscarPorTexto(busquedaNormalizada, pageable);
        return pagina.map(this::toDTO);
    }

    public UsuarioDetalleDTO obtenerUsuario(Long id) {
        return toDetalleDTO(obtenerUsuarioOError(id));
    }

    // ============================================================
    // Altas y cambios
    // ============================================================

    /** Correo normalizado, o null si viene vacio: el correo es opcional. */
    private String normalizarEmail(String email) {
        if (email == null) {
            return null;
        }
        String valor = email.trim();
        return valor.isEmpty() ? null : valor;
    }

    @Transactional
    public UsuarioDTO crearUsuario(UsuarioCrearDTO dto) {
        String email = normalizarEmail(dto.getEmail());
        if (email != null && usuarioRepositorio.existsByEmail(email)) {
            throw new NegocioExcepcion("Ya existe un usuario con el email: " + email);
        }
        if (usuarioRepositorio.existsByUsuario(dto.getUsuario())) {
            throw new NegocioExcepcion("Ya existe un usuario con el nombre: " + dto.getUsuario());
        }

        validarPassword(dto.getPassword(), true);

        if (dto.getAsignaciones() != null) {
            validarAsignacionesUnicasPorEscuela(dto.getAsignaciones());
        }

        // Foto: si viene archivo, se guarda en disco y se obtiene la URL.
        // Si no, se usa la fotoUrl que venga en el DTO (o null).
        //
        // La foto es OPCIONAL: si el archivo no se puede procesar, el usuario se crea igual y se
        // devuelve un AVISO en la respuesta. Antes esto abortaba el alta completa (hallazgo H-04).
        String fotoUrl = dto.getFotoUrl();
        String aviso = null;
        if (dto.getFotoArchivo() != null && !dto.getFotoArchivo().isEmpty()) {
            try {
                fotoUrl = archivoServicio.guardarArchivo(dto.getFotoArchivo(), "usuario_");
            } catch (Exception e) {
                // Se atrapa Exception y no solo IOException a proposito: la foto es opcional, asi que
                // CUALQUIER fallo al guardarla (imagen corrupta, formato no permitido, archivo que no
                // es imagen y ni siquiera se puede leer) no debe tirar el alta. El detalle va al log.
                logger.warn("No se pudo procesar la foto del usuario; se crea sin foto: {}",
                        e.getMessage(), e);
                aviso = AVISO_FOTO;
            }
        }

        Usuario usuario = new Usuario();
        usuario.setUsuario(dto.getUsuario());
        usuario.setNombreCompleto(dto.getNombreCompleto());
        usuario.setEmail(email);
        // Vigencia: se guarda tal cual llega. Vacio (null) = sin limite, que es como estan todos los
        // usuarios anteriores a este cambio.
        usuario.setVigenteHasta(dto.getVigenteHasta());
        usuario.setFotoUrl(fotoUrl);
        usuario.setActivo(dto.getActivo() != null ? dto.getActivo() : true);
        usuario.setUltimoAcceso(null);
        usuario.setPasswordHash(passwordEncoder.encode(dto.getPassword()));

        Usuario guardado = usuarioRepositorio.save(usuario);

        crearAsignaciones(guardado, dto.getAsignaciones());

        UsuarioDTO respuesta = toDTO(guardado);
        respuesta.setAviso(aviso);
        return respuesta;
    }

    @Transactional
    public UsuarioDTO actualizarUsuario(Long usuarioId, UsuarioCrearDTO dto) {
        Usuario usuario = obtenerUsuarioOError(usuarioId);
        String email = normalizarEmail(dto.getEmail());

        // Unicidad (excluyendo el mismo registro)
        if (!java.util.Objects.equals(usuario.getEmail(), email) &&
                email != null &&
                usuarioRepositorio.existsByEmailAndIdNot(email, usuarioId)) {
            throw new NegocioExcepcion("Ya existe otro usuario con el email: " + email);
        }
        if (!usuario.getUsuario().equals(dto.getUsuario()) &&
            usuarioRepositorio.existsByUsuarioAndIdNot(dto.getUsuario(), usuarioId)) {
            throw new NegocioExcepcion("Ya existe otro usuario con el nombre: " + dto.getUsuario());
        }

        List<AsignacionEscuelaRolDTO> asignaciones = dto.getAsignaciones();

        // Anti auto-escalada: un ADMIN no puede cambiarse a sí mismo los roles.
        if (Objects.equals(usuarioId, getUsuarioAutenticadoId())
                && asignaciones != null
                && !mismasAsignaciones(usuarioId, asignaciones)) {
            throw new NegocioExcepcion("auto_asignacion_no_permitida",
                    "No puedes modificar tus propias asignaciones de escuela y rol. "
                    + "Solicítalo a otro administrador.");
        }

        if (asignaciones != null) {
            validarAsignacionesUnicasPorEscuela(asignaciones);
        }

        // ------------------------------------------------------------
        // FOTO
        // Reglas:
        //   · Si viene archivo nuevo → eliminar la foto anterior y guardar la nueva.
        //   · Si no viene archivo pero sí fotoUrl en el DTO → usarla (permite
        //     limpiar la foto enviando cadena vacía).
        //   · Si no viene ni archivo ni fotoUrl → NO tocar la foto existente.
        //   · Si el archivo nuevo no se puede procesar → se guarda todo lo demás y se avisa.
        // ------------------------------------------------------------
        String aviso = null;
        if (dto.getFotoArchivo() != null && !dto.getFotoArchivo().isEmpty()) {
            if (usuario.getFotoUrl() != null) {
                archivoServicio.eliminarArchivo(usuario.getFotoUrl());
            }
            try {
                String nuevaFotoUrl = archivoServicio.guardarArchivo(dto.getFotoArchivo(), "usuario_");
                usuario.setFotoUrl(nuevaFotoUrl);
            } catch (Exception e) {
                // Igual que en el alta: la foto es opcional, los demas cambios se guardan y se avisa.
                // Se atrapa Exception (no solo IOException) por el mismo motivo que arriba.
                logger.warn("No se pudo procesar la foto del usuario; se guarda sin cambiarla: {}",
                        e.getMessage(), e);
                aviso = AVISO_FOTO;
            }
        } else if (dto.getFotoUrl() != null) {
            // Cadena vacía limpia la foto; null significa "no tocar".
            if (dto.getFotoUrl().isBlank()) {
                if (usuario.getFotoUrl() != null) {
                    archivoServicio.eliminarArchivo(usuario.getFotoUrl());
                }
                usuario.setFotoUrl(null);
            } else {
                usuario.setFotoUrl(dto.getFotoUrl());
            }
        }

        // Campos básicos
        usuario.setUsuario(dto.getUsuario());
        usuario.setNombreCompleto(dto.getNombreCompleto());
        usuario.setEmail(email);
        // Vigencia: se guarda tal cual llega. Vacio (null) = sin limite, que es como estan todos los
        // usuarios anteriores a este cambio.
        usuario.setVigenteHasta(dto.getVigenteHasta());

        if (dto.getActivo() != null) {
            usuario.setActivo(dto.getActivo());
        }

        validarPassword(dto.getPassword(), false);
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            usuario.setPasswordHash(passwordEncoder.encode(dto.getPassword()));
            // Cambiar la contrasena revoca las sesiones abiertas: si alguien la habia robado, el
            // token que tuviera deja de valer al instante (antes seguia sirviendo hasta 24 horas).
            usuario.setTokenVersion((usuario.getTokenVersion() == null ? 0 : usuario.getTokenVersion()) + 1);
        }

        usuarioRepositorio.save(usuario);

        // Si vienen asignaciones, se reemplazan todas por las del formulario.
        if (asignaciones != null) {
            usuarioEscuelaRolRepositorio.deleteByUsuarioId(usuarioId);
            usuarioEscuelaRolRepositorio.flush();
            Usuario recargado = usuarioRepositorio.findById(usuarioId)
                    .orElseThrow(() -> new NegocioExcepcion("usuario_no_encontrado",
                            "Usuario no encontrado con ID: " + usuarioId));
            crearAsignaciones(recargado, asignaciones);
            UsuarioDTO respuesta = toDTO(recargado);
            respuesta.setAviso(aviso);
            return respuesta;
        }

        UsuarioDTO respuesta = toDTO(usuario);
        respuesta.setAviso(aviso);
        return respuesta;
    }

    @Transactional
    public void cambiarEstado(Long id, boolean activo) {
        Usuario usuario = obtenerUsuarioOError(id);
        if (!activo && Objects.equals(id, getUsuarioAutenticadoId())) {
            throw new NegocioExcepcion("auto_desactivacion_no_permitida",
                    "No puedes desactivar tu propia cuenta.");
        }
        usuario.setActivo(activo);
        usuarioRepositorio.save(usuario);
    }

    @Transactional
    public void eliminarUsuario(Long usuarioId) {
        Usuario usuario = obtenerUsuarioOError(usuarioId);

        if (Objects.equals(usuarioId, getUsuarioAutenticadoId())) {
            throw new NegocioExcepcion("auto_eliminacion_no_permitida",
                    "No puedes eliminar tu propia cuenta.");
        }

        // Eliminar foto del disco si existe
        if (usuario.getFotoUrl() != null) {
            archivoServicio.eliminarArchivo(usuario.getFotoUrl());
        }

        usuarioEscuelaRolRepositorio.deleteByUsuarioId(usuarioId);
        usuarioRepositorio.deleteById(usuarioId);
    }

    // ============================================================
    // Internos
    // ============================================================

    /**
     * Valida la lista de asignaciones ANTES de tocar la base de datos:
     *   · Cada asignación debe traer escuela y rol válidos.
     *   · No puede haber dos asignaciones para la MISMA escuela.
     */
    private void validarAsignacionesUnicasPorEscuela(List<AsignacionEscuelaRolDTO> asignaciones) {
        Set<Long> escuelasVistas = new HashSet<>();
        for (AsignacionEscuelaRolDTO asignacion : asignaciones) {
            if (asignacion == null
                    || asignacion.getEscuelaId() == null || asignacion.getEscuelaId() == 0L
                    || asignacion.getRolId() == null || asignacion.getRolId() == 0L) {
                throw new NegocioExcepcion("asignacion_invalida",
                        "Cada asignación debe tener una escuela y un rol válidos.");
            }
            if (!escuelasVistas.add(asignacion.getEscuelaId())) {
                throw new NegocioExcepcion("escuela_duplicada",
                        "Un usuario solo puede tener un rol por escuela. " +
                        "La escuela con ID " + asignacion.getEscuelaId() +
                        " aparece dos veces en la lista.");
            }
        }
    }

    private void crearAsignaciones(Usuario usuario, List<AsignacionEscuelaRolDTO> asignaciones) {
        if (asignaciones == null || asignaciones.isEmpty()) {
            return;
        }
        for (AsignacionEscuelaRolDTO asignacion : asignaciones) {
            crearAsignacion(usuario, asignacion);
        }
    }

    private void crearAsignacion(Usuario usuario, AsignacionEscuelaRolDTO dto) {
        Escuela escuela = escuelaRepositorio.findById(dto.getEscuelaId())
                .orElseThrow(() -> new NegocioExcepcion("Escuela no encontrada con ID: " + dto.getEscuelaId()));
        Rol rol = rolRepositorio.findById(dto.getRolId())
                .orElseThrow(() -> new NegocioExcepcion("Rol no encontrado con ID: " + dto.getRolId()));

        UsuarioEscuelaRol asignacion = new UsuarioEscuelaRol();
        asignacion.setUsuario(usuario);
        asignacion.setEscuela(escuela);
        asignacion.setRol(rol);
        asignacion.setActivo(dto.getActivo() != null ? dto.getActivo() : true);
        usuarioEscuelaRolRepositorio.save(asignacion);
    }

    /**
     * Compara las asignaciones actuales del usuario con las solicitadas.
     * Se comparan pares (escuelaId:rolId) en TODAS las escuelas, no solo en
     * la activa.
     */
    private boolean mismasAsignaciones(Long usuarioId, List<AsignacionEscuelaRolDTO> solicitadas) {
        Set<String> actuales = usuarioEscuelaRolRepositorio
                .findByUsuarioId(usuarioId)
                .stream()
                .filter(r -> Boolean.TRUE.equals(r.getActivo()))
                .filter(r -> r.getEscuela() != null && r.getRol() != null)
                .map(r -> r.getEscuela().getEscuelaId() + ":" + r.getRol().getRolId())
                .collect(Collectors.toSet());

        Set<String> nuevas = solicitadas.stream()
                .filter(a -> a.getEscuelaId() != null && a.getRolId() != null)
                .map(a -> a.getEscuelaId() + ":" + a.getRolId())
                .collect(Collectors.toSet());

        return actuales.equals(nuevas);
    }

    private void validarPassword(String password, boolean obligatoria) {
        if (password == null || password.isBlank()) {
            if (obligatoria) {
                throw new NegocioExcepcion("password_obligatoria",
                        "La contraseña es obligatoria para crear un usuario");
            }
            return;
        }
        // La regla completa (longitud, composicion y obvias) vive en PoliticaPassword, para que el
        // alta, la actualizacion y el restablecimiento no puedan desfasarse (hallazgo H-06).
        PoliticaPassword.validar(password);
    }

    private UsuarioDTO toDTO(Usuario usuario) {
        List<UsuarioEscuelaRol> asignaciones = usuarioEscuelaRolRepositorio
                .findByUsuarioId(usuario.getUsuarioId());

        List<String> roles = asignaciones.stream()
                .filter(a -> a.getRol() != null)
                .map(a -> a.getRol().getNombre())
                .distinct()
                .collect(Collectors.toList());

        List<String> escuelas = asignaciones.stream()
                .filter(a -> a.getEscuela() != null)
                .map(a -> a.getEscuela().getNombre())
                .distinct()
                .collect(Collectors.toList());

        return new UsuarioDTO(
                usuario.getUsuarioId(),
                usuario.getUsuario(),
                usuario.getNombreCompleto(),
                usuario.getEmail(),
                usuario.getFotoUrl(),
                usuario.getActivo(),
                usuario.getUltimoAcceso(),
                usuario.getVigenteHasta(),
                roles,
                escuelas,
                // El aviso se rellena despues, solo en el alta o la edicion que lo necesiten.
                null
        );
    }

    private UsuarioDetalleDTO toDetalleDTO(Usuario usuario) {
        List<UsuarioEscuelaRol> asignaciones = usuarioEscuelaRolRepositorio
                .findByUsuarioId(usuario.getUsuarioId());

        List<UsuarioEscuelaRolDTO> asignacionesDTO = asignaciones.stream()
                .filter(a -> a.getEscuela() != null && a.getRol() != null)
                .map(a -> new UsuarioEscuelaRolDTO(
                        a.getUsuarioEscuelaRolId(),
                        a.getEscuela().getEscuelaId(),
                        a.getEscuela().getNombre(),
                        a.getRol().getRolId(),
                        a.getRol().getNombre(),
                        a.getActivo()
                ))
                .collect(Collectors.toList());

        return new UsuarioDetalleDTO(
                usuario.getUsuarioId(),
                usuario.getUsuario(),
                usuario.getNombreCompleto(),
                usuario.getEmail(),
                usuario.getFotoUrl(),
                usuario.getActivo(),
                usuario.getUltimoAcceso(),
                usuario.getVigenteHasta(),
                asignacionesDTO
        );
    }
}