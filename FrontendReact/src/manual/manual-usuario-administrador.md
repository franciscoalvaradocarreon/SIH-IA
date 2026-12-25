# Manual de usuario del administrador

**SIH · Sistema Integral de Horarios**

Versión del documento: 25/12/2026.
El nombre, la versión y el commit del sistema desplegado se ven en la parte inferior de la barra lateral: pasa el cursor sobre la versión para ver el detalle.

Este manual está escrito para quien administra una o varias escuelas en el SIH. Cubre tanto la **operación académica** (catálogos, disponibilidad, asignaciones, generación de horarios, vistas y reportes) como la **administración del sistema** (escuelas, usuarios, roles, permisos de menú y menús).

Se describe lo que ves en cada pantalla y para qué sirve cada opción. Las etiquetas de botones y campos se muestran **en negritas**; la ruta de cada pantalla aparece entre paréntesis. El mapa completo de rutas está al final.

> **Convenciones**
> - `*` en una etiqueta indica campo obligatorio.
> - **Guardar** se refiere al botón principal de cada formulario, que puede llamarse **Crear**, **Actualizar**, **Guardar** o **Guardar Disponibilidad** según la pantalla.
> - La **escuela activa** y el **semestre activo** son los que se ven arriba en la barra lateral. Salvo que se diga otra cosa, todo lo que hagas aplica a esa escuela y a ese semestre.
> - Este documento es la referencia completa. La pantalla **Manual** del sistema ofrece una guía resumida integrada.

## Contenido

1. [Cómo funciona el sistema](#como-funciona)
2. [Acceso, sesión y recuperación de contraseña](#acceso)
3. [La interfaz general](#interfaz)
4. [Administración del sistema](#administracion)
5. [Catálogos académicos](#catalogos)
6. [Asignaciones y disponibilidad](#planeacion)
7. [Generador automático de horarios (IA)](#generador-ia)
8. [Tablero manual de horarios](#tablero-manual)
9. [Vistas de consulta](#vistas)
10. [Reportes](#reportes)
11. [Inicio y manual integrado](#inicio)
12. [Buenas prácticas de administración](#buenas-practicas)
13. [Problemas frecuentes](#problemas)
14. [Comportamientos conocidos y limitaciones](#limitaciones)
15. [Mapa de pantallas y rutas](#mapa)

---

<a id="como-funciona"></a>
## 1. Cómo funciona el sistema

El SIH organiza el horario de una escuela para **un semestre y un turno a la vez**. El semestre es el contenedor de todo (turnos, grupos, maestros, materias, aulas, bloques, asignaciones y horarios); el turno es la división operativa dentro de él (por ejemplo, MATUTINO y VESPERTINO).

### 1.1 Piezas del sistema

| Pieza | Qué es |
|---|---|
| **Escuela** | Institución cuyos datos están separados del resto. Un usuario puede pertenecer a varias escuelas y tener un rol distinto en cada una. |
| **Semestre** | Periodo académico (por ejemplo, «Ago 2026 - Ene 2027»). Pueden existir varios semestres activos; el **semestre activo** se elige en la barra lateral y delimita casi todas las pantallas. |
| **Turno** | Matutino, vespertino, etc. Pertenece a un semestre y tiene su propia rejilla de bloques. Los grupos, maestros, materias, aulas y tipos de espacio pertenecen a un turno. |
| **Especialidad** | Carrera o área (Programación, Recursos Humanos…). Pertenece a un turno. Es opcional en un grupo. |
| **Grupo** | Grupo escolar (por ejemplo, 3A) con grado, turno, especialidad opcional y capacidad. |
| **Maestro** | Docente con datos de contacto, título, apodo y foto opcional. Pertenece a un turno. |
| **Materia** | Nombre, clave, créditos, horas por semana y color. Pertenece a un turno. |
| **Aula** | Espacio físico con nombre, edificio, piso y, opcionalmente, un **tipo de espacio**. |
| **Tipo de espacio** | Catálogo de **Laboratorio** y **Taller** del turno. Se elige en el aula: «Aula normal» es no elegir ninguno. |
| **Bloque horario** (Turno-Horario) | Un día (lunes a viernes), hora de inicio, hora de fin, orden y si es **clase** o **descanso**. Forma la rejilla del turno. |
| **Disponibilidad** | Casillas día × hora marcadas para un maestro o un grupo. El generador solo coloca clases en bloques habilitados. |
| **Asignación** | La relación «este grupo lleva esta materia con este maestro, en esta aula, estas horas por semana, con esta distribución». Es la entrada principal del generador. |
| **Horario** | Las clases efectivamente colocadas en la rejilla del semestre y turno. Es el resultado que consultan las vistas y los reportes. |
| **Corrida** | Una propuesta de horario guardada (con sus métricas) o una foto del horario actual. No cambia el horario hasta que se **Aplica** o se **Usa**. |

### 1.2 Jerarquía y alcance

```
Escuela
└─ Semestre
   └─ Turno
      ├─ Especialidades
      ├─ Grupos
      ├─ Maestros
      ├─ Materias
      ├─ Aulas ── Tipo de espacio (Laboratorio / Taller)
      └─ Turno-Horario (rejilla de bloques: días, horas, descansos)
```

Sobre esa estructura se apoyan las **asignaciones**, la **disponibilidad** y el **horario**. Las pantallas de administración (escuelas, usuarios, roles, menús) son globales y no dependen del semestre activo.

Las pantallas de catálogos y horarios trabajan **por turno**: en varias de ellas no se muestra nada hasta elegir un turno activo. Los turnos inactivos no se ofrecen en esos selectores.

### 1.3 Orden recomendado para dejar un semestre listo

1. **Administración**: crea o revisa la escuela; asigna usuarios y roles; configura el menú de cada rol si hace falta.
2. **Semestres y turnos**: crea el semestre, márcalo activo y elige el semestre en la barra lateral; crea sus turnos y actívalos.
3. **Turno-Horario**: define los bloques de cada turno: días, horas, descansos y orden. Sin rejilla el generador no puede trabajar.
4. **Catálogos del turno**: especialidades, maestros, materias, grupos, aulas y, si usas laboratorios o talleres, los tipos de espacio. Puedes traer algunos de otro semestre.
5. **Disponibilidad**: marca qué bloques pueden usarse para cada maestro y cada grupo.
6. **Asignaciones**: captura materia + maestro + aula por grupo, con horas y distribución; decide su estado activo.
7. **Genera** el horario con el Generador IA (puedes pre-validar antes) o ajusta a mano en el Tablero manual.
8. **Revisa** las métricas y conflictos; guarda una corrida si quieres conservar una opción.
9. **Aplica** la opción elegida al horario vigente.
10. **Consulta** vistas por grupo, maestro y aula y obtén los reportes (pantalla, PDF o Excel).

### 1.4 Qué hace el motor y qué no

- Respeta las **reglas duras**: sin choques de grupo, maestro o aula; solo en bloques disponibles del grupo y del maestro; solo bloques del turno del grupo; una sesión de varias horas debe ocupar bloques contiguos; no dos sesiones de la misma materia el mismo día dentro de un grupo.
- Persigue, por orden de importancia: **colocar todas las horas**; después evitar arranques tarde y huecos; después acercarse a la **distribución** pedida y favorecer las **adyacencias** (clases pegadas del mismo maestro y grupo con materias distintas).
- **No escribe el horario mientras genera.** Solo lo cambia **Usar este** (en la ficha de un intento) o **Aplicar** (en una corrida guardada), o **Guardar** en el Tablero manual.
- El **asesor IA** es opcional y solo propone el orden en que se intentan las materias. Todas las reglas las valida el motor propio; si el asesor falla, el intento sigue por la vía heurística.
- El horario se genera con la **escuela activa** y el **semestre activo**. Cambiar de semestre en la barra lateral cambia el contexto de trabajo.

---

<a id="acceso"></a>
## 2. Acceso, sesión y recuperación de contraseña

### 2.1 Iniciar sesión (`/login`)

La pantalla de acceso muestra el encabezado **SIH**, el título «Bienvenido» y los campos:

| Elemento | Descripción |
|---|---|
| **Usuario o correo** | Puedes escribir tu nombre de usuario o tu correo electrónico. Si no coincide con ningún correo, el sistema lo busca como usuario. |
| **Contraseña** | Tu contraseña. Se envía al pulsar **Iniciar sesión**; mientras carga se muestra «Cargando...». |
| **¿Olvidaste tu contraseña?** | Enlace a la pantalla de recuperación. |
| **Colores del sistema** | Selector de paleta. Se guarda **en este navegador**, no en tu cuenta. Opciones: **Terracotta + Mustard** (cálido y artesanal), **Navy + Electric Blue** (confianza, azul eléctrico), **Plum + Lavender** (suave y moderno) y **Emerald + Mint** (fresco y calmado). La paleta solo se puede elegir desde esta pantalla. |
| **Botón de tema** | Alterna modo claro / oscuro. Se recuerda en este navegador; también puedes cambiarlo desde la barra lateral. |

Después de iniciar sesión:

- Si tienes **una sola escuela**, el sistema entra directo al inicio.
- Si tienes **varias escuelas**, se abre «Selecciona tu escuela» (`/seleccionar-escuela`) con tarjetas de nombre y dirección. Elige una para entrar.
- Si tu cuenta **no está asignada a ninguna escuela activa**, verás un mensaje que te pide contactar al administrador.

> **La escuela activa no se cambia desde un selector dentro de la aplicación.** Para trabajar en otra escuela, cierra sesión y vuelve a entrar; si tienes varias, aparecerá el selector.

### 2.2 Sesión, cierre y seguridad

- La sesión caduca automáticamente a las **24 horas**. Al caducar se cierra y vuelves al inicio de sesión.
- **Cerrar sesión** (parte inferior de la barra lateral) avisa al servidor y **revoca los tokens de todas las sesiones de tu cuenta**. Para volver a entrar hay que iniciar sesión de nuevo.
- **Cambiar la contraseña** de un usuario (desde **Editar Usuario** o mediante recuperación) también revoca todas sus sesiones abiertas. Si cambias tu propia contraseña, tu sesión actual se cierra y deberás entrar de nuevo.
- **Intentos fallidos de inicio de sesión**: se permiten 5 fallos por usuario+IP en una ventana de 15 minutos; el bloqueo dura 15 minutos. También hay un límite de 20 fallos por IP. Si te queda un solo intento, el mensaje te avisa. El bloqueo temporal no cambia la contraseña.
- No compartas cuentas: cada quien debe tener su usuario y su rol. Los cambios de rol, escuela o contraseña hechos por un administrador deben comunicarse al usuario.

### 2.3 Contraseñas

La política se aplica al **crear** un usuario, al **cambiar la contraseña** desde Editar Usuario y al **restablecerla** por correo. La contraseña debe:

- Tener entre **12 y 128 caracteres**.
- Combinar **letras y números** (no solo letras ni solo dígitos).
- No ser el mismo carácter repetido.
- No contener **secuencias de 4 o más** caracteres seguidos (`1234`, `abcd`, `4321`…) ni filas de teclado (`qwerty`, `asdfg`…).
- No contener palabras del sistema: `sih`, `admin`, `administrador`, `escuela`, `colegio`, `preparatoria`, `secundaria`, `bachillerato`, `instituto`, `maestro`, `docente`, `alumno`, `grupo`, `materia`, `horario`, `semestre`, `turno`, `calendario`, `direccion`, `sistema`, `usuario`, `contrasena`, `password`, `mexico`, entre otras.
- No aparecer en la lista de contraseñas públicas filtradas, ni siquiera quitándole dígitos o símbolos.

> La pantalla de restablecimiento muestra su propio mínimo de 7 caracteres y una barra de fortaleza solo informativa. **La regla efectiva del servidor es la de esta sección (12–128 y política completa).**

### 2.4 Recuperar la contraseña (`/recuperar-password`)

1. En el acceso, pulsa **¿Olvidaste tu contraseña?**.
2. Escribe tu **Correo electrónico** y pulsa **Enviar enlace de recuperación**.
3. El sistema mostrará siempre el mensaje «Revisa tu correo» (exista o no la cuenta), para no revelar qué correos están registrados. El enlace **vence en 30 minutos** y es de **un solo uso**.
4. Al abrir el enlace, la pantalla **Nueva contraseña** pide la contraseña y su confirmación. Puedes mostrarlas u ocultarlas con el icono del ojo; la barra de fortaleza es orientativa. Al guardar correctamente verás «Contraseña actualizada» y volverás al inicio de sesión.

Límites y consideraciones:

- Hay un máximo de **3 solicitudes por usuario y 10 por IP cada hora**; al excederlo, el servicio ignora la solicitud en silencio o responde con un error de demasiadas solicitudes.
- El enlace solo se puede enviar si el usuario tiene **correo electrónico capturado** y el servidor tiene el correo saliente configurado. Si el usuario no tiene correo o el mensaje no llega, un administrador puede cambiarle la contraseña desde **Administración → Usuarios → Editar Usuario**.
- Si el enlace aparece como inválido o expirado, solicita uno nuevo. Solicitar otro invalida los anteriores.
- Revisa la carpeta de correo no deseado y confirma con soporte que el envío de correo esté configurado.

### 2.5 Vigencia de los usuarios

En **Editar Usuario** puede definirse una fecha **Vigencia hasta**:

- Vacío = **sin límite**.
- La cuenta es válida **todo el día indicado** y vence al día siguiente.
- Al intentar entrar vencida, el sistema muestra «La vigencia de tu usuario terminó el dd/mm/aaaa. Contacta al administrador.».
- La vigencia **no se aplica a los usuarios con rol ADMIN**: un administrador sigue entrando aunque su fecha esté vencida.
- Una cuenta desactivada no entra, aunque tenga vigencia.

---

<a id="interfaz"></a>
## 3. La interfaz general

### 3.1 Barra lateral

La barra lateral queda fija a la izquierda y contiene:

| Elemento | Qué hace |
|---|---|
| **Botón de plegar/expandir** | Colapsa la barra a iconos o la vuelve a mostrar. El tooltip dice «Colapsar menú» o «Expandir menú». Plegada, muestra los iconos de las pantallas; los grupos aparecen como sus hijos con su tooltip. |
| **Escuela activa y rol principal** | Muestra el nombre de la escuela y una insignia con el rol principal (ADMIN, COORDINADOR, MAESTRO u otro). Es el rol **en la escuela activa**. |
| **Selector de semestre** | Lista solo los **semestres activos**, del más reciente al más antiguo. La elección se recuerda en este navegador. Si no hay semestres activos muestra «Sin semestres activos». |
| **Menú** | Árbol de pantallas según tu rol en la escuela activa (ver 3.2). Se puede plegar/expandir por grupos. El elemento activo se resalta. |
| **Cerrar sesión** | Cierra la sesión y revoca los tokens de la cuenta. El tooltip incluye además la versión y el commit. |
| **Versión** | La versión desplegada en formato corto; al pasar el cursor se ve aplicación, versión, commit y fecha de construcción. Útil para soporte. |
| **Tema** | Alterna modo claro/oscuro; el cambio se recuerda en el navegador. |

> **Mientras hay una generación IA en curso**, el menú no permite cambiar de pantalla: muestra el aviso «Hay una generación de horario en curso. Termínala o espera a que acabe antes de cambiar de página.».

### 3.2 El menú es configurable

El menú lateral se arma con la tabla de menús y las asignaciones **Rol-Menú** de tu rol **en la escuela activa**. La instalación base suele traer esta organización (los nombres pueden variar si el administrador los editó):

| Grupo | Pantallas típicas |
|---|---|
| Inicio | Dashboard |
| Administracion | Menus, Roles, Rol-Menu, Escuelas, Usuarios |
| Catalogos | Semestres, Turnos, Turno-Horario, Especialidades, Maestros, Materias, Grupos, Aulas, Lab / Taller |
| Horarios | Disponib. Maestros, Disponib. Grupos, Asignacion, Gen. Horario Manual, Gen. Horario IA |
| Vistas | Vista Grupos, Vista Maestros, Vista Aulas |
| Reportes | Horario por Grupo, Reporte Cerebro, Reporte Asignación |

- Si un rol **no tiene menús configurados**, el sistema usa un menú mínimo de respaldo: Dashboard y Semestres; si el rol es ADMIN, además Escuelas y Menús. Aparece el aviso «Menú sin configurar».
- Que una pantalla aparezca en el menú (o que escribas su URL) **no garantiza el permiso**: el servidor sigue validando el rol. Si no tienes permiso, la petición responde 403 y algunas pantallas lo muestran como lista vacía.
- Si tu rol cambia o te asignan otra escuela, **cierra sesión y vuelve a entrar** para que el menú y los permisos reflejen el cambio.
- El menú se recarga al navegar; los cambios de **Rol-Menú** se ven al entrar a otra pantalla o recargar.

### 3.3 Patrones comunes de las pantallas

- **Recargar**: vuelve a pedir los datos de la pantalla. En listados suele volver a la página 1 sin borrar los filtros.
- **Buscar**: los listados que tienen buscador filtran en el servidor. En muchas pantallas la búsqueda se dispara automáticamente al escribir (aprox. 500 ms) y con Enter o el botón **Buscar** cuando existe.
- **Anterior / Siguiente**: paginación. El texto «Mostrando N de TOTAL» se refiere a las filas de la página actual (N) frente al total. No hay números de página. «Siguiente» se deshabilita cuando la página trae menos filas de las esperadas; si el total es múltiplo exacto del tamaño de página, puede habilitarse una página más que se ve vacía.
- **Editar** (lápiz): abre el formulario del registro.
- **Activar / Desactivar**: cambia el estado de inmediato, normalmente sin confirmación. No es lo mismo que eliminar: el registro sigue existiendo.
- **Eliminar** (papelera): abre una ventana de confirmación con el aviso «Esta acción no se puede deshacer». Si el registro tiene dependencias, el sistema lo impide y explica cuál es. En esos casos conviene **desactivar** en lugar de eliminar.
- **Nuevo / Nueva …**: abre el alta. Los formularios de alta y edición comparten campos; el botón principal se llama **Crear** en alta y **Actualizar** en edición.
- **Cancelar**: vuelve al listado sin guardar. Normalmente no pregunta si hay cambios sin guardar.
- La mayoría de acciones exitosas **no muestran un aviso**: vuelven a la pantalla anterior o recargan la lista. Los errores de negocio sí se muestran en un recuadro rojo.
- Algunos errores de carga o de cambio de estado solo se registran en la consola del navegador y no aparecen en pantalla. Si una lista se ve vacía de forma inesperada, pulsa **Recargar** o recarga la página antes de suponer que no hay datos.
- Los campos marcados con `*` son obligatorios. Varias pantallas tienen además límites de longitud que solo valida el servidor; el mensaje de error te lo indica.
- El sistema no tiene un botón «Deshacer» global. Lo que más se parece es **Deshacer** del Tablero manual (quita el último cambio del borrador antes de guardar) y las corridas guardadas (para volver a un estado anterior del horario).

---

<a id="administracion"></a>
## 4. Administración del sistema

Las cinco pantallas de este bloque están dentro del grupo **Administracion** y requieren el rol **ADMIN**. Son globales: no se limitan al semestre activo.

### 4.1 Escuelas (`/administracion/escuelas`)

Aquí se ven las escuelas a las que tu usuario tiene acceso, en **tarjetas**. Cada tarjeta muestra nombre, clave, estado (**Activa** en verde / **Inactiva** en rojo), dirección y teléfono si existen. El logo no se muestra en la tarjeta.

**Controles de la lista**

- **Nueva Escuela**: abre el alta.
- **Buscar por nombre o clave...**: filtra por nombre o clave; no busca por dirección, teléfono ni nombre largo.
- Paginación de 10: «Mostrando N de TOTAL escuelas», **Anterior** / **Siguiente**. No hay filtro por estado.
- Acciones por tarjeta: **Editar**, **Desactivar**/**Activar** (sin confirmación) y **Eliminar** (abre «Confirmar eliminación»; «¿Estás seguro de que quieres eliminar esta escuela?»). Si hay semestres, usuarios u otras dependencias, el borrado se bloquea y se sugiere desvincular primero o desactivar.
- No hay mensaje de lista vacía: si no hay escuelas, solo se ve la página vacía.

**Formulario Nueva Escuela / Editar Escuela** (`/administracion/escuelas/new` y `/edit/:id`)

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Nombre \*** | Sí | Nombre corto o abreviatura; máximo 150 caracteres. |
| **Nombre largo** | No | Nombre completo de la institución; máximo 150. Es el que suele salir en encabezados de reportes. |
| **Clave \*** | Sí | Clave única de la escuela; máximo 30. No puede repetirse. |
| **Dirección** | No | Máximo 255. |
| **Teléfono** | No | Máximo 20; texto libre. |
| **Logo** | No | JPG, PNG o GIF de hasta 5 MB. Se valida el contenido real, se re-codifica y se guarda con nombre nuevo; máximo 30 millones de píxeles. Recomendado PNG con fondo transparente. Vista previa y botón rojo de papelera para quitarlo. |

- Botones **Crear** / **Actualizar** y **Cancelar**. Al guardar se vuelve a la lista; no hay aviso de éxito.
- La clave es única. Un duplicado muestra «Ya existe una escuela con la clave…».
- Al editar no se cambia el estado de la escuela (se usa el botón de la tarjeta).
- Si se guarda un logo nuevo, el anterior se elimina; con la papelera de la vista previa puede quitarse el logo.
- Esta pantalla solo lista las escuelas cuyos IDs están en tu sesión. **Una escuela recién creada no aparece de inmediato** ni en la lista ni en los selectores de usuario hasta que exista una asignación usuario-escuela-rol para tu cuenta y vuelvas a iniciar sesión. En la práctica, el alta de una escuela nueva requiere apoyo de operación/soporte.
- **No hay campos de color** en la escuela. Los colores de la aplicación se eligen desde la pantalla de acceso (paleta).

### 4.2 Usuarios (`/administracion/usuarios`)

Gestiona las cuentas de acceso. La lista muestra **tarjetas** con foto o inicial, nombre completo, `@usuario`, estado (**Activo** verde / **Inactivo** rojo), correo, chips de roles y, si tiene, nombres de escuelas. No muestra la vigencia ni el último acceso.

**Controles de la lista**

- **Nuevo Usuario**.
- **Buscar por nombre, email o usuario...**: búsqueda parcial por nombre completo, correo o nombre de usuario.
- Paginación de 10; sin filtros por estado, rol o escuela. El listado es **global**: muestra usuarios de todas las escuelas.
- Acciones por tarjeta: **Editar**, **Desactivar**/**Activar** (estado de la cuenta completa, sin confirmación) y **Eliminar** (modal «¿Estás seguro de que quieres eliminar este usuario?»).
- **No hay un botón para resetear la contraseña desde la tarjeta.** La contraseña se cambia en **Editar**.
- Si el usuario se guardó pero la foto no se pudo procesar, al volver a la lista aparece un aviso ámbar que puedes cerrar con **Cerrar**. El resto de los datos sí se guardó.
- No hay confirmación de éxito ni búsqueda de página: se aplican los patrones comunes.

**Formulario Nuevo Usuario / Editar Usuario** (`/administracion/usuarios/new` y `/edit/:id`)

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Nombre de usuario \*** | Sí | Máximo 50, único. Es lo que el usuario escribirá en el acceso si no usa su correo. |
| **Correo electrónico (opcional)** | No | Formato de correo válido, máximo 100, único si se captura. Vacío se guarda sin correo. Sin correo no habrá recuperación por enlace. |
| **Nombre completo \*** | Sí | Máximo 150. |
| **Vigencia hasta** | No | Último día de acceso. Vacío = sin límite. No se aplica a usuarios con rol ADMIN. |
| **Contraseña \*** | Sí al crear; opcional al editar | Al crear es obligatoria y debe cumplir la política (sección 2.3). Al editar, dejar en blanco conserva la actual; capturar una nueva la cambia y cierra todas las sesiones del usuario. No hay campo de confirmación. |
| **Foto** | No | JPG, PNG o GIF hasta 5 MB; se re-codifica y se guarda con nombre nuevo. Vista previa y botón rojo de papelera. Si el procesamiento falla, la cuenta se guarda igual y se muestra el aviso ámbar en la lista. |
| **Usuario activo** | No | Interruptor. Inactivo impide el acceso sin borrar la cuenta. |
| **Asignaciones** | No | Botón **Agregar** para añadir filas de escuela, rol y casilla **Activo**. |

**Asignaciones (escuela + rol)**

- Cada fila tiene **Escuela** (desplegable), **Rol** (desplegable) y casilla **Activo**, más un botón rojo de papelera para quitar la fila. No hay confirmación al quitar una fila.
- Un usuario solo puede tener **un rol por escuela**. Se pueden añadir varias escuelas con roles distintos.
- Si no hay filas: «No hay asignaciones. Haz clic en "Agregar" para asignar una escuela y rol.».
- La casilla **Activo** controla solo esa asignación: un usuario puede estar activo como coordinador en una escuela e inactivo en otra.
- Al guardar, las asignaciones del formulario **reemplazan por completo** a las que había: quitar una fila la elimina; desmarcar Activo la deja inactiva.
- Se puede guardar sin ninguna asignación, pero el usuario quedará sin escuelas y no podrá entrar.
- Los desplegables de escuela y rol traen los primeros 100 registros. Si tienes muchos, los que queden fuera no aparecerán.
- **Protecciones**: no puedes modificar tus propias asignaciones ni eliminar tu propia cuenta; el servidor lo rechaza. Un ADMIN no puede desactivarse a sí mismo desde el botón de la tarjeta, pero **evita desactivar tu propia cuenta desde el formulario Editar Usuario** (ahí la protección no aplica y podrías quedarte fuera).
- Un cambio de rol, escuela o asignación **no cambia tu sesión actual**: el usuario debe cerrar sesión y volver a entrar.
- Al eliminar un usuario se borran su cuenta, su foto y sus asignaciones. Si no quieres perder el historial, **desactívalo**.

### 4.3 Roles (`/administracion/roles`)

Catálogo de roles **globales**. La relación rol-menú se configura en la pantalla Rol-Menú (4.4); aquí solo se crea, edita y elimina el rol.

**Lista**

- **Nuevo Rol** y buscador **Buscar por nombre...**.
- Tarjetas con nombre, descripción (si existe) y acciones **Editar** y **Eliminar**. Paginación de 10.
- No hay estado activo/inactivo, ni columna de usuarios asignados, ni indicación visual de roles protegidos.

**Formulario Nuevo Rol / Editar Rol**

| Campo | Obligatorio | Reglas |
|---|---|---|
| **Nombre \*** | Sí | Máximo 30. Se guarda en **MAYÚSCULAS**; único sin distinguir mayúsculas. |
| **Descripción** | No | Máximo 150. Solo informativa. |

- **Roles protegidos del sistema**: `ADMIN`, `COORDINADOR` y `SUPERADMIN`. No se pueden crear con esos nombres, ni editar (ni siquiera su descripción) ni eliminar. La lista no los distingue; al intentarlo, el servidor muestra el motivo.
- No se puede eliminar un rol que tenga cualquier usuario asignado (aunque la asignación esté inactiva). Primero hay que quitar la asignación a esos usuarios desde Editar Usuario.
- Un rol nuevo nace **sin menús**: después de crearlo, ve a Rol-Menú, asígnale las pantallas y asígnalo a los usuarios. Nada de esto último surte efecto hasta que el usuario vuelva a iniciar sesión.
- El rol `ADMIN` incluye la administración; `COORDINADOR` es el rol operativo académico. Los permisos efectivos de escritura de catálogos y horarios son ADMIN o COORDINADOR. Los demás roles solo pueden consultar lo que el servidor permita y lo que su Rol-Menú muestre.

### 4.4 Gestión de Permisos — Rol-Menú (`/administracion/rolmenu`)

Decide **qué entradas del menú lateral** ve cada rol. Es global: el mismo rol produce el mismo menú en cualquier escuela.

**Sin rol seleccionado** aparece «Selecciona un rol para gestionar sus permisos». Elige un rol en **Seleccionar Rol \*** (lista de hasta 100) para ver sus menús.

**Con un rol seleccionado**

- Botón **Asignar Menús** (se convierte en **Cancelar** al abrir/cerrar el panel).
- Tabla «Menús asignados a …» con columnas **Menú**, **Ruta** y **Acciones**. Un botón rojo de papelera por fila **desasigna** el menú tras la confirmación «¿Estás seguro de que quieres desasignar este menú del rol?».
- Buscador **Buscar por menú o ruta...**: filtra la tabla y, si el panel está abierto, **el mismo** texto filtra también el árbol de asignación. Se conserva al cambiar de rol.
- Botón **Recargar** (recarga roles, menús y asignaciones).

**Panel Asignar Menús**

- Muestra un árbol de menús activos con casillas. La flecha de cada nodo lo expande o colapsa.
- Al marcar un menú que tiene hijos se marcan **ese menú y todos sus descendientes**; al desmarcarlo se desmarcan todos. Marcar un hijo no marca automáticamente al padre.
- Los nodos con hijos muestran cuántos hijos directos llevan seleccionados.
- El buscador **Buscar menú...** convierte el árbol en una **lista plana** de coincidencias; ahí cada casilla marca o desmarca solo ese menú.
- El contador «N menús seleccionados» incluye también asignaciones a menús inactivos que no se muestran en el árbol.
- **Guardar Asignaciones** reemplaza **todo** el conjunto de menús del rol por el marcado: desmarcar y guardar quita; no es incremental.
- Hay dos cancelaciones distintas: el **Cancelar** de dentro del panel cierra y vuelve a cargar las asignaciones reales (descarta lo marcado); el **Cancelar** superior (el mismo botón Asignar Menús) solo pliega el panel y **conserva** lo marcado.
- El botón Guardar está deshabilitado si no hay ningún menú marcado. Para dejar un rol sin menús hay que desasignar las filas una a una.

**Reglas importantes**

- Un menú hijo **solo se ve en la barra lateral si su menú padre también está activo y asignado al rol**. Marca siempre la rama completa (padre e hijos).
- Los menús **inactivos** no se pueden asignar de nuevo desde el panel; las asignaciones antiguas a ellos siguen en la tabla.
- Quitar menús al rol ADMIN o a tu propio rol puede dejarte sin accesos visibles en la barra lateral. Las rutas siguen existiendo, pero no tendrás enlaces. Haz cambios de permisos con cuidado.
- Los cambios se ven al navegar a otra pantalla o al recargar la aplicación. Si el usuario cambia de rol, necesita volver a iniciar sesión.
- Esta pantalla no cambia permisos del servidor: el Rol-Menú controla lo visible; los `@PreAuthorize` del backend siguen mandando. Asignar una pantalla de administración a un rol que no es ADMIN no le da acceso.
- La asignación es por rol global, no por escuela.

### 4.5 Gestión de Menús (`/administracion/menus`)

Edita el árbol de navegación del sistema. Es global, no depende de la escuela ni del semestre activo. No asigna menús a roles: para eso está Rol-Menú.

**Lista**

- **Recargar**, **Nuevo Menú**, buscador **Buscar por etiqueta o ruta...**; paginación de 15.
- Columnas: **Menú** (nombre e icono), **Ruta**, **Padre** (o «Raíz»), **Nivel** (Principal, Nivel 2, Nivel 3…), **Orden**, **Estado** (Activo/Inactivo) y **Acciones**.
- Acciones: **Editar**, **Desactivar**/**Activar** (sin confirmación) y **Eliminar**. El modal de borrado pide confirmación; si el menú tiene submenús, el servidor lo impide. Hay que eliminarlos o desactivar el padre.
- Desactivar un menú lo quita de la barra lateral; si es un padre, **también oculta a sus hijos** aunque sigan activos. Sus asignaciones Rol-Menú se conservan y vuelven a aplicar si se reactiva.
- Si no hay resultados se ve «No hay menús disponibles».

**Formulario Nuevo Menú / Editar Menú**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Etiqueta \*** | Sí | Máximo 100; única sin distinguir mayúsculas. Es el texto que se ve en el menú. |
| **Ruta** | No | Máximo 255; texto libre. Debe coincidir con una ruta real del sistema (por ejemplo `/catalogo/maestros`). La pantalla no valida que exista. |
| **Icono** | No | Selector visual con buscador «Buscar icono...» y un catálogo cerrado de iconos. Muestra el nombre del icono; si no existe en el catálogo, la barra lateral usa las dos primeras letras como respaldo. No hay botón para dejar el icono vacío una vez elegido; se sustituye por otro. |
| **Menú Padre** | No | «Sin padre (Raíz)» o un menú padre **activo** de nivel 1 o 2 (se ofrecen los primeros 100). El nivel se calcula automáticamente: raíz = 1, hijo de nivel 1 = 2, etc. No elijas como padre un descendiente de este mismo menú: la pantalla solo impide que sea su propio padre directo y podrías crear un ciclo. |
| **Orden** | No | Número, por defecto 0. Define el orden de aparición (menor primero). |
| **Menú activo** | No | Interruptor; activo por defecto. |

- Botones **Crear**/**Actualizar** y **Cancelar**. Al cambiar el padre, el nivel se recalcula y no se cascada a los hijos existentes.
- No hay campos de escuela, semestre, color ni descripción.
- La ruta es libre: si escribes una ruta que no existe en el frontend, la entrada aparecerá pero llevará a «Página no encontrada».

---

<a id="catalogos"></a>
## 5. Catálogos académicos

Los catálogos se organizan por **semestre activo** (barra lateral) y, dentro de él, por **turno**. Salvo Semestres, todos trabajan con el semestre activo; la mayoría pide primero un **turno activo** en un selector y no muestra datos hasta que lo elijas.

Reglas comunes:

- Los selectores de turno solo ofrecen **turnos activos** del semestre activo. Si no hay ninguno, verás «No hay turnos activos en este semestre» y la lista permanece oculta.
- Los listados de estado muestran activos e inactivos: **Activo/Inactivo** (o **Activa/Inactiva**) es un estado lógico. Desactivar no borra ni desvincula; el registro deja de ofrecerse en los selectores de otros formularios.
- **Recargar** vuelve a cargar los datos y suele volver a la primera página sin borrar los filtros seleccionados.
- **Traer de otro semestre** (donde existe) copia **solo el alcance del turno seleccionado** desde el turno del semestre de origen que se llama igual. No sobrescribe: si el registro ya existe o choca, lo **salta** y te presenta un resumen de lo omitido. No copia datos relacionados (asignaciones, disponibilidad, horarios) salvo que la pantalla diga otra cosa. El semestre de origen puede estar inactivo.
- Los desplegables suelen traer como máximo 100 registros (turnos, grupos, especialidades…). Con catálogos muy grandes, lo que quede fuera no aparecerá en el selector.
- Los formularios de alta/edición se abren desde el listado y regresan a él. Normalmente **no se conserva la página**, y algunos tampoco conservan el turno seleccionado (se indica en cada caso).
- Los errores de dependencia al eliminar bloquean el borrado. Desactivar el registro suele ser la alternativa segura.

### 5.1 Semestres (`/catalogo/semestres`)

Pantalla «Gestión de Semestres». Lista **todos** los semestres de la escuela activa (activos e inactivos), sin depender del semestre seleccionado en la barra lateral.

- **Nuevo Semestre**, **Recargar**, buscador **Buscar semestre...** (nombre y descripción), paginación de 10.
- Columnas: **Semestre**, **Descripción**, **Estado** y **Acciones**.
- Acciones: **Editar**, **Activar/Desactivar** y **Eliminar**. El borrado pide confirmación y se bloquea si el semestre tiene turnos, grupos, asignaciones, horarios, aulas, maestros o materias asociados; el mensaje sugiere qué quitar primero o desactivar.
- Estado vacío: «No hay semestres registrados» con enlace **Crear primer semestre**.

**Formulario**

| Campo | Obligatorio | Reglas |
|---|---|---|
| **Nombre \*** | Sí | Máximo 100; único por escuela sin distinguir mayúsculas. Se conserva tal como se escribe. Ej.: «Semestre 2025-1». |
| **Descripción** | No | Texto libre. |
| **Semestre activo** | No | Interruptor; activo por defecto en un alta. |

- Pueden existir **varios semestres activos**. El selector de la barra lateral lista todos los activos.
- Si desactivas el semestre que está elegido en la barra lateral, el selector no se actualiza al instante; recarga la página para que desaparezca.
- No hay importación ni copia entre semestres.

### 5.2 Turnos (`/catalogo/turnos`)

Pantalla «Gestión de Turnos». Los turnos que se listan son los del **semestre activo** de la barra lateral; si no hay semestre activo, se muestran todos los turnos de la escuela. No hay desplegable de semestre en esta pantalla.

- **Nuevo Turno**, **Recargar**, **Traer de otro semestre** y buscador **Buscar turno...** (nombre y descripción); paginación de 10.
- Columnas: **Turno**, **Descripción**, **Semestre**, **Estado** y **Acciones**. Acciones: **Editar**, **Activar/Desactivar**, **Eliminar**.
- **Traer de otro semestre** abre «Traer turnos de otro semestre»: eliges **Semestre de origen** y el destino es el semestre activo. Copia **solo los turnos** (nombre, descripción y estado activo/inactivo). **No copia la rejilla de bloques**; para eso está Turno-Horario. Salta los turnos que ya tengan el mismo nombre en el destino. El resultado queda en el modal hasta que pulsas **Cerrar**.
- El borrado se bloquea si el turno tiene bloques horarios, grupos, maestros, asignaciones, materias, especialidades o aulas.

**Formulario Nuevo Turno / Editar Turno**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Nombre \*** | Sí | Máximo 40. El servidor lo guarda en **MAYÚSCULAS** y sin espacios exteriores. Único por escuela + semestre + nombre (puede repetirse el mismo nombre en otro semestre). Ej.: MATUTINO, VESPERTINO. |
| **Descripción** | No | Texto libre. Ej.: «Horario de 7:00 a 13:00». |
| **Turno activo** | No | Interruptor; activo por defecto. Al editar refleja el estado guardado. |

- **El formulario no muestra campo de semestre**: el turno se crea en el semestre activo de la barra lateral. Si no hay semestre activo podría quedar «Sin semestre» en el listado; asegúrate de tenerlo seleccionado. Al editar un turno con otro semestre activo, se reasigna al semestre activo actual.
- La rejilla de bloques se configura aparte en Turno-Horario (5.3).

### 5.3 Turno-Horario — Gestión de Horarios (`/catalogo/turnos/horarios`)

Aquí se define **la rejilla del turno**: qué días y a qué horas hay clase y dónde van los descansos. Todo el horario, la disponibilidad, las vistas y los reportes se apoyan en esta rejilla. Solo se pueden editar turnos **activos**.

**Parte superior**

- Selector **Seleccionar Turno:** con los turnos activos del semestre activo. Al entrar suele seleccionarse el primero; si la URL lleva un ID válido, ese.
- Botones **Recargar**, **Traer de otro semestre** y **Agregar Hora**. Agregar Hora solo está habilitado si hay un turno activo elegido.
- Si no hay turnos activos: «No hay turnos activos» y el estado vacío correspondiente. Sin bloques: «No hay horarios configurados» / «Haz clic en "Agregar Hora" para comenzar».
- **Traer de otro semestre** abre «Traer la rejilla de otro semestre»: eliges el **Semestre de origen** y se copian **todos los bloques del turno que se llama igual** (días, horas, descanso y orden). Si un bloque choca por día y hora con uno existente —incluido el idéntico—, se salta y se informa; no sobrescribe. Tampoco crea el turno destino.

**La rejilla**

- Se muestran cinco tarjetas, una por día (Lunes a Viernes). Cada una indica `(N horas)`, que es la cantidad de bloques de ese día **incluidos los descansos**, no minutos.
- Cada bloque muestra columnas **Orden**, **Inicio**, **Fin**, **Tipo** (`Clase` o `Descanso`) y **Acciones** (Editar, Eliminar).
- En Martes a Viernes aparece **Copiar Lunes** / **Copiar Martes** / … (el día inmediatamente anterior). Copia **todos** los bloques de ese día al actual (mismos días convertidos, horas, tipo y orden). Si el día destino ya tiene bloques, pide confirmación con el aviso de que serán reemplazados y muestra los bloques a copiar; si está vacío, copia directamente. El día origen no se toca. Si la copia falla a mitad puede quedar parcial; no es una operación atómica.
- Si un día no tiene bloques se ve «No hay horas configuradas para este día».

**Formulario Nueva Hora / Editar Hora** (se abre debajo del selector)

| Campo | Obligatorio | Detalle |
|---|---|---|
| **Día \*** | Sí | Lunes a Viernes (no hay sábado ni domingo). |
| **Hora Inicio \*** | Sí | Hora `HH:mm`; por defecto 07:00. Debe ser anterior a la hora de fin. |
| **Hora Fin \*** | Sí | Hora `HH:mm`; por defecto 07:50. |
| **Orden** | No | Número, por defecto 0. Se usa para ordenar los bloques del día (menor primero). No es único ni se calcula solo; procura que refleje el orden real. |
| **Es descanso** | No | Interruptor. Apagado = **Es clase**; encendido = **Es descanso**. |

- Botones **Guardar** (alta) / **Actualizar** (edición) y la **X** para cerrar sin guardar (no hay botón Cancelar textual).
- Validaciones: inicio debe ser anterior a fin; **no se permiten solapamientos** en el mismo turno y día, ni entre clases ni entre descansos ni mixto. Bloques contiguos (fin = inicio siguiente) sí se permiten. El orden no se valida contra las horas.
- **Un descanso** es un hueco de la rejilla marcado como pausa: no es clase, pero ocupa tiempo, se muestra como fila ámbar «Descanso» en vistas/reportes, cuenta en el número de bloques y se copia/importa con su bandera.
- **Eliminar** un bloque pide confirmación. Se bloquea si hay dependencias: horarios de grupos, disponibilidad de grupos o disponibilidad de maestros (aunque la fila de disponibilidad esté marcada como no disponible). Primero hay que quitar esas disponibilidades u horarios; si no, desactiva el turno.
- Los turnos inactivos no se pueden gestionar: el selector solo lista activos y el servidor rechaza cambios.
- Si un turno no tiene bloques de ningún tipo, no se muestra ninguna tarjeta de día.

### 5.4 Especialidades (`/catalogo/especialidades`)

Pantalla «Especialidades». **Depende de un turno activo**: el filtro **Turno \*** es obligatorio y, sin él, solo se ve «Selecciona un turno para ver sus especialidades». Cada especialidad pertenece a un turno y no tiene estado activo/inactivo.

- Botones **Nueva Especialidad**, **Recargar** y **Traer de otro semestre** (deshabilitado sin turno).
- Filtro **Turno \***, buscador **Buscar por nombre...** (con ayuda de espera/Enter), lista paginada de 12.
- Columnas: **Nombre**, **Turno**, **Acciones** (Editar, Eliminar). Vacío: «No hay especialidades disponibles» con enlace **Crear primera especialidad**.
- El borrado pide confirmación y se bloquea si hay grupos o asignaciones asociados.

**Formulario Nueva Especialidad / Editar Especialidad**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Nombre \*** | Sí | Máximo 50; único por semestre + turno, sin distinguir mayúsculas. Ej.: Programación, Contabilidad. |
| **Turno \*** | Sí | Solo turnos activos del semestre activo. El semestre no se muestra: es el semestre activo. Ayuda: «La especialidad solo estará disponible en este turno». |

- Botones **Crear** / **Actualizar** y **Cancelar**. Si no hay turnos activos, el desplegable y el botón de guardar quedan deshabilitados.
- **Traer de otro semestre**: desde el turno seleccionado, elige **Semestre de origen** y copia solo las especialidades del turno del origen que tenga **el mismo nombre** que el turno destino. Salta las que ya existan con el mismo nombre en ese turno. No copia grupos ni asignaciones.

### 5.5 Maestros (`/catalogo/maestros`)

Pantalla «Maestros». Necesita **semestre activo** y un **turno activo** elegido en **Turno \***. Solo se muestran los maestros de ese turno (activos e inactivos).

- Botones **Nuevo Maestro**, **Recargar** y **Traer de otro semestre**; filtro **Turno \*** y buscador **Buscar por nombre, apellido, apodo, email o título...** con botón **Buscar**. La búsqueda no incluye teléfono.
- Columnas: **Maestro** (foto o iniciales), **Título**, **Apodo**, **Turno**, **Email**, **Teléfono**, **Estado** y **Acciones**. Paginación de 10, ordenada por apellidos y nombre.
- Acciones: **Editar**, **Activar/Desactivar**, **Eliminar**. Al eliminar, el servidor bloquea si hay asignaciones (aunque estén inactivas) o casillas de disponibilidad **marcadas como disponibles**; las filas de disponibilidad en «no disponible» se limpian automáticamente. El mensaje sugiere eliminar primero las asignaciones o desactivar al maestro.
- **Traer de otro semestre**: elige **Semestre de origen**; copia los maestros del turno del origen **del mismo nombre** que el turno destino, con sus datos, estado y foto (la foto se recodifica y se guarda como archivo nuevo). No copia asignaciones ni disponibilidad. Si un maestro ya existe en el destino (mismo nombre y apellidos), se salta. Si la foto falta o está dañada, el maestro se importa sin foto.
- Vacío: «No hay maestros en el semestre …» o «No hay maestros disponibles», con enlace **Crear primer maestro**.

**Formulario Nuevo Maestro / Editar Maestro**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Título** | No | Máximo 20. Ej.: Lic., Mtro., Dr., Mtra. |
| **Nombre \*** | Sí | Máximo 80. |
| **Apellidos \*** | Sí | Máximo 100. |
| **Apodo** | No | Máximo 15. Es el nombre corto que se usa en las celdas y algunos reportes. Ej.: «El Profe». |
| **Email** | No | Formato de correo válido, máximo 100. |
| **Teléfono** | No | Máximo 40; texto libre, sin formato obligatorio. |
| **Turno \*** | Sí | Solo turnos activos del semestre activo. Ayuda: «El maestro quedará asignado a este turno dentro del semestre». |
| **Foto** | No | **Seleccionar foto** / **Cambiar foto**. JPG, PNG o GIF hasta 5 MB; vista previa circular. Se valida el contenido real, se recodifica y se guarda con nombre nuevo; se rechazan SVG y archivos dañados. Límite de 30 millones de píxeles. |

- No hay campo de estado en el formulario: un maestro nuevo nace **activo** y el estado se cambia con el botón de la fila. Editar no cambia el estado.
- Unicidad: nombre + apellidos por semestre + turno, sin distinguir mayúsculas. El mismo maestro puede repetirse en otro turno o semestre.
- Botones **Crear**/**Actualizar** y **Cancelar**. Al guardar vuelve a la lista sin conservar el filtro de turno.
- **Quitar la foto**: el botón rojo de papelera de la vista previa solo la quita de la pantalla. En la edición actual, guardar sin subir otra foto **conserva la foto anterior en el servidor**. Para cambiarla, sube una nueva; si necesitas eliminarla definitivamente, avisa a soporte.
- **Traer de otro semestre** no copia asignaciones ni disponibilidad.

### 5.6 Materias (`/catalogo/materias`)

Pantalla «Materias». Requiere **turno activo** elegido en **Turno \***. El semestre activo se muestra como chip.

- Botones **Nueva Materia**, **Recargar** y **Traer de otro semestre**; filtro **Turno \***; buscador **Buscar por nombre o clave...** con botón **Buscar** (búsqueda automática a los 500 ms o con Enter); paginación de 12.
- Columnas: **Clave** (con punto de color), **Nombre**, **Turno**, **Créditos**, **Hrs/Sem**, **Color**, **Estado** y **Acciones**. Acciones: **Editar**, **Activar/Desactivar**, **Eliminar**.
- Vacío: «No hay materias en el semestre … (Turno: …)» con enlace **Crear primera materia**.
- El borrado se bloquea si la materia está en asignaciones (aunque estén inactivas) o en bloques de horario; sugiere eliminar esas dependencias o desactivar.
- **Traer de otro semestre**: del turno del origen con el mismo nombre, copia las materias que no tengan ya la misma clave en el turno destino. Copia nombre, clave, descripción, créditos, color, horas y **estado activo/inactivo**. No copia asignaciones ni horarios.

**Formulario Nueva Materia / Editar Materia**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Clave \*** | Sí | Máximo 50; única por semestre + turno, sin distinguir mayúsculas. Ayuda: «Única por semestre y turno». Ej.: MAT-101. |
| **Nombre \*** | Sí | Máximo 100. Ej.: Matemáticas I. |
| **Turno \*** | Sí | Solo turnos activos del semestre activo. |
| **Descripción** | No | Texto libre; se recorta al guardar. |
| **Créditos** | No | Número entero ≥ 0; por defecto 0. |
| **Horas por Semana \*** | Sí | Número entero; debe ser mayor que 0. Es la carga semanal que el generador intentará colocar. |
| **Color** | No | Selector de color y campo hexadecimal (por ejemplo `#3B82F6`); en un alta se propone un color aleatorio de una paleta sugerida. **Aleatorio** genera otro. Si se deja vacío se envía `#808080`. Ese color pinta las clases en vistas y reportes. |
| **Materia activa** | No | Interruptor, activo por defecto. **Importante:** en el estado actual este interruptor no se persiste al crear ni al editar; para activar o desactivar una materia usa el botón de la fila en el listado. |

- Botones **Crear** / **Actualizar** y **Cancelar**. Al guardar vuelve con la búsqueda y el turno que había, pero no con la página.
- Duplicar la clave en el mismo turno muestra el motivo del servidor y no guarda.
- No hay campo de especialidad en la materia; las materias son del turno.

### 5.7 Grupos (`/catalogo/grupos`)

Pantalla «Grupos». Requiere **turno activo**. El semestre activo es el de la barra lateral.

- Botones **Nuevo Grupo**, **Recargar** y **Traer de otro semestre**.
- Filtros: **Buscar** (placeholder «Buscar por nombre, grado o turno...»; también busca por especialidad), **Turno \*** (solo activos), **Filtrar por Especialidad** (depende del turno; «Todas las del turno» por defecto). Al cambiar el turno se limpia la especialidad.
- Lista paginada de 12. Columnas: **Nombre**, **Grado** (badge 1° a 6°), **Turno**, **Especialidad**, **Capacidad**, **Estado**, **Acciones**.
- Acciones: **Editar**, **Activar/Desactivar**, **Eliminar**. El borrado se bloquea si hay asignaciones o bloques de disponibilidad **marcados como disponibles**; las filas de disponibilidad en no disponible se limpian automáticamente antes de borrar. Si hay horarios, las asignaciones ya bloquean; el mensaje sugiere quitar primero las asignaciones o desactivar el grupo.
- **Traer de otro semestre**: del turno homónimo del origen copia los grupos con su nombre, grado, capacidad y estado. La especialidad se busca por nombre **dentro del turno destino**; si el grupo tenía una especialidad que no existe aquí, se salta y se informa. No copia asignaciones, disponibilidad ni horarios, ni crea especialidades.

**Formulario Nuevo Grupo / Editar Grupo**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Nombre \*** | Sí | Máximo 20. Se guarda en **MAYÚSCULAS**. Ej.: 3A, 4B, 5C. Único sin distinguir mayúsculas en la escuela, nombre y especialidad (procura no repetirlo). |
| **Grado \*** | Sí | Lista 1° a 6°. |
| **Capacidad** | No | Número ≥ 0; por defecto 0. Ej.: 30. |
| **Turno \*** | Sí | Solo turnos activos. |
| **Especialidad** | No | Solo especialidades del turno elegido; si el turno no tiene, se avisa. Si cambias de turno, la especialidad que ya no exista se limpia. |
| **Grupo activo** | No | Interruptor; activo por defecto. Sí se persiste. |

- Botones **Crear** / **Actualizar** y **Cancelar**.
- No hay chip de semestre en este formulario; el semestre es el activo.
- Al volver al listado se pierde el filtro de turno seleccionado; vuelve a elegirlo si quieres ver tus grupos.

### 5.8 Aulas (`/catalogo/aulas`)

Pantalla «Aulas». Requiere **turno activo**.

- Botones **Nueva Aula**, **Recargar** y **Traer de otro semestre**.
- Filtro **Turno \*** y buscador **Buscar por nombre, edificio, piso o descripción...** con botón **Buscar** (automático a los 500 ms o Enter). En la práctica el servidor busca por **nombre, edificio y piso**; la descripción no se usa en la búsqueda.
- Lista paginada de 20. Columnas: **Nombre**, **Edificio**, **Piso**, **Turno**, **Descripción**, **Estado** y **Acciones**.
- Acciones: **Editar**, **Activar/Desactivar**, **Eliminar**. El borrado se bloquea si hay horarios o asignaciones que usan el aula.
- **Traer de otro semestre**: del turno homónimo del origen copia las aulas que no existan por nombre en el destino, con nombre, edificio, piso, descripción y estado. **No copia el tipo de espacio** (el aula importada queda como aula normal) y no copia horarios, asignaciones ni disponibilidad.
- Nota visual: la insignia de tipo en el listado puede mostrar «Taller» para aulas tipadas aunque su tipo sea Laboratorio; el tipo real se ve en el formulario de edición.

**Formulario Nueva Aula / Editar Aula**

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Nombre \*** | Sí | Máximo 50; único por semestre + turno sin distinguir mayúsculas. Se guarda en mayúsculas. Ayuda: «Único por semestre y turno». Ej.: Aula 101, Laboratorio 1. |
| **Turno \*** | Sí | Solo turnos activos. Ayuda: «El aula quedará disponible en este turno dentro del semestre». |
| **Edificio** | No | Máximo 50. Se guarda en mayúsculas. |
| **Piso** | No | Máximo 50. Texto libre (por ejemplo «Planta Baja», «1er Piso»). |
| **Descripción** | No | Máximo 255. |
| **Tipo de espacio** | No | Por defecto **Aula normal**. Opciones: los tipos activos del turno, mostrados como «Taller · nombre» o «Laboratorio · nombre». Ayuda: «Un solo tipo por aula, o ninguno. Las clases solo rotan entre aulas del mismo tipo.» |
| **Aula activa** | No | Interruptor; activo por defecto. Sí se persiste. |

- Botones **Crear** / **Actualizar** y **Cancelar**.
- Al cambiar de turno, las opciones de Tipo de espacio se recargan con los tipos activos de ese turno. Procura revisar el tipo antes de guardar si cambiaste de turno.
- Aquí no existe una casilla «taller»: el tipo se decide en este campo y en el catálogo Laboratorios y talleres.

### 5.9 Laboratorios y talleres (`/catalogo/tipos-espacio`)

Título visible «Laboratorios y talleres». Es el catálogo de **tipos de espacio** de la escuela, el semestre y el turno elegidos: cada tipo es **Laboratorio** o **Taller**. El tipo se asigna después en el formulario de Aula.

- Requiere semestre activo. Selector **Turno \*** con los turnos activos; se selecciona el primero al entrar.
- **Recargar**, **Nuevo tipo**; tabla con **Clase**, **Nombre**, **Estado** y **Acciones**. Se muestran activos e inactivos. No hay buscador ni paginador.
- Acciones por fila: **Editar**, **Desactivar**/**Activar** y **Eliminar**. El estado se cambia de inmediato.
- **Eliminar** es una **baja lógica**: el tipo queda inactivo, deja de ofrecerse al crear aulas y las aulas que ya lo usan lo conservan. No se puede eliminar físicamente desde la pantalla y no hace falta quitar el tipo a las aulas.
- El modal **Nuevo tipo** / **Editar tipo** tiene **Clase** (Laboratorio o Taller) y **Nombre \*** (máximo 80; por ejemplo «Laboratorio de Cómputo»). En alta hay casilla **Activo**. Únicos por turno + clase + nombre, sin distinguir mayúsculas; el mismo nombre puede existir como Laboratorio y como Taller. **Cancelar** cierra; **Guardar** guarda.
- Si un turno todavía no tiene tipos, aquí se crean. No hay importación desde otro semestre en esta pantalla.
- Los tipos los usan las aulas del turno y, con la bandera «Asignar talleres desde el stock» del generador, las clases que se imparten en esos tipos.

---

<a id="planeacion"></a>
## 6. Asignaciones y disponibilidad

Este bloque es el corazón de la preparación del horario: qué materia lleva cada grupo, con quién, dónde y en qué patrones; y en qué bloques puede colocarse cada maestro y cada grupo.

### 6.1 Asignaciones (`/horarios/asignacion`)

Pantalla «Asignaciones Grupo-Materia-Maestro». Lista todas las asignaciones del semestre activo (activas e inactivas) con sus filtros, y permite crear, editar, activar/desactivar y eliminar.

**Filtros y navegación**

- Filtros en cascada: **Turno** → **Especialidad** → **Grupo** → **Maestro**. Sin turno no se consultan asignaciones y se muestra «Selecciona un turno para ver las asignaciones».
- **Turno**: solo turnos activos del semestre activo. Al elegirlo se limpian los demás filtros y suele autoseleccionarse el primer grupo disponible.
- **Especialidad**: «Todas las especialidades» o una del turno. **Grupo**: «Todos los grupos» o uno; las opciones muestran nombre, grado y especialidad. **Maestro**: «Todos los maestros» o uno; el desplegable solo ofrece maestros que ya tienen alguna asignación bajo los filtros actuales.
- **Filtros activos:** muestra chips con los filtros aplicados y el botón **Limpiar**.
- La cabecera de la tabla muestra el grupo seleccionado (o «Todos los grupos» / «Sin turno seleccionado»), la navegación **Anterior** / **Siguiente** entre grupos (no entre páginas) con «posición de total», y el total de horas de la página actual. Si no hay grupo elegido, muestra «Mostrando N de total asignaciones».
- **Recargar** y **Nueva Asignación** (deshabilitado sin turno). La URL conserva filtros y página.
- Paginación de 12 filas: «Mostrando N de … asignaciones» + chip con las horas de la página; **Anterior** / **Siguiente**.

**Tabla**

Columnas: **Grupo**, **Turno**, **Materia** (punto de color + clave y nombre), **Maestro**, **Aula** (o «Sin aula»), **Distribución**, **Horas**, **Estado** (Activo/Inactivo) y **Acciones**.

- Acciones por fila: **Editar**, **Activar/Desactivar** (sin confirmación) y **Eliminar**.
- **Eliminar** pide confirmación. El servidor bloquea la eliminación si la asignación tiene bloques de horario generados; el mensaje pide eliminarlos/regenerarlos o desactivar la asignación.
- Si no hay resultados: «No hay asignaciones» o «No hay asignaciones que coincidan con los filtros», con enlace **Crear primera asignación**.

**Formulario Nueva Asignación / Editar Asignación** (`/horarios/asignacion/new` y `/edit/:id`)

| Campo | Obligatorio | Reglas y ayuda |
|---|---|---|
| **Grupo \*** | Sí | Solo grupos activos del semestre activo. Opción: «nombre - turno (especialidad)». Al elegirlo se determina el turno y se filtran los demás catálogos. |
| **Turno** | Calculado | Solo lectura. Muestra el turno del grupo o «Selecciona un grupo primero». Ayuda: «Se asigna automáticamente según el grupo». No se puede elegir aparte. |
| **Materia \*** | Sí | Solo materias activas del turno del grupo. Opción: «nombre (clave)». |
| **Maestro \*** | Sí | Solo maestros activos del turno del grupo, ordenados por apellido. |
| **Aula \*** | Sí | Solo aulas activas del turno del grupo. Opción: «nombre - edificio» si tiene edificio. No muestra el tipo de espacio. |
| **Horas por materia/aula \*** | Sí | Entero entre **1 y 35**. Es la cantidad de horas semanales que se deben colocar para ese grupo/materia/maestro/aula. |
| **Color (hex)** | No | Selector de color + campo de texto hexadecimal (`#RRGGBB`). En un alta se propone uno aleatorio. Se usa para pintar la materia en vistas y reportes. |
| **Distribución** | No | Patrón de reparto de las horas en la semana: números separados **por comas, sin espacios**, cuya suma sea igual a las horas. Por ejemplo `1,1,1` (tres sesiones de 1 h), `2,1` (una sesión de 2 h y una de 1 h), `1,2` o `2,2`. **No se asignan días concretos**: indica el tamaño de las sesiones; el motor decide los días. |
| **Asignación activa** | No | Interruptor, activo por defecto. |

- **Distribución es opcional**: si se deja vacía, se permite. Si se escribe, solo admite números y comas y la suma debe coincidir con **Horas** (se muestra si coincide o no). **No uses los ejemplos sin comas** que aparecen en la ayuda de la pantalla («111», «21»): el sistema los interpreta como los números 111 y 21 y no suman lo esperado. Escribe siempre `1,1,1` o `2,1`.
- No existe campo de **Especialidad** en la asignación; la especialidad viene del grupo. Tampoco existe un campo **Taller**: el aula se elige en **Aula** y el tipo (Laboratorio/Taller) se definió en el catálogo de Aulas. Las opciones de materia, maestro y aula se filtran por turno, no por especialidad.
- Botones **Crear** / **Actualizar** y **Cancelar**. Al guardar vuelve al listado conservando grupo, especialidad y turno (no necesariamente maestro ni página).
- Errores frecuentes: horas fuera de rango, distribución con formato inválido o suma distinta, grupo sin turno, selección de materia/maestro/aula inexistente en el turno.
- La lista y el formulario **no imponen unicidad** de grupo+materia+maestro+aula; procura no duplicar asignaciones equivalentes.
- Una asignación se puede desactivar sin borrarla; los generadores consideran las asignaciones activas del turno.

### 6.2 Disponibilidad de Maestros (`/horarios/disponibilidad-maestro`)

Vista de consulta y edición de la rejilla semanal de disponibilidad de un maestro. Trabaja con el semestre activo; la disponibilidad depende del **turno del maestro**.

**Controles de consulta**

- Botón **Traer de otro semestre** (deshabilitado sin turno): abre el modal de importación que se describe abajo.
- Filtros **Turno** y **Maestro**. El turno lista solo turnos activos; el maestro lista solo maestros activos del turno. Ambos suelen autoseleccionar el primero; puedes cambiar de maestro con **Anterior** / **Siguiente** o con las flechas **←** / **→** del teclado (salvo que el foco esté en un campo).
- Cabecera del maestro: nombre, turno, **Editar** (abre el formulario) y **Recargar** (vuelve a pedir la disponibilidad del maestro).
- Si no hay maestros: «Sin maestros en este turno». Si no hay turno activo: «No hay turnos activos en este semestre».

**Rejilla de días × horas**

- Columnas **Hora**, **Lunes** a **Viernes**; una fila por cada bloque del turno (sin contar descansos). Si no hay bloque ese día/hora se muestra `-` («Sin horario»).
- **Verde**: casilla disponible (`disponible=true`). **Gris**: no disponible o sin fila (no habilitada). **Naranja**: el maestro ya tiene una clase en ese bloque del horario vigente. El naranja tiene prioridad visual sobre verde y gris: sirve para detectar clases existentes en el horario actual, **no impide editar** ni borra clases.
- Leyenda: verde «Disponible», naranja «Con clase en el horario», gris «No disponible», `-` «Sin horario».
- La línea «Última actualización: …» es la hora de renderizado de la pantalla, no una marca guardada en el servidor.

**Contadores**

- **Bloques disponibles**, **No disponibles**, **Total**: cuentan las entradas del mapa de disponibilidad devuelto. No equivalen a todas las casillas visibles: las naranjas con bandera disponible siguen sumando como disponibles.
- **Horas: N h asignadas**: suma de las horas de las asignaciones activas del maestro en el semestre (no filtra por turno). Es la carga que debe cubrir el maestro, no el número de casillas marcadas.

**Edición** (`/horarios/disponibilidad-maestro/edit/:id`)

- Título «Editar Disponibilidad de Maestro» (o «Configurar…» por la ruta `/new`, que no tiene enlace en la interfaz).
- Campos **Turno \*** y **Maestro \*** (solo activos). Puedes cambiar de turno/maestro dentro del formulario; en modo edición se intenta conservar el maestro del enlace.
- La rejilla es cliqueable: cada bloque es un botón. **Verde = disponible**; al pulsarlo pasa a gris (no disponible). **Gris = no disponible**; al pulsarlo pasa a verde. Los cambios son solo locales hasta guardar.
- En este formulario **no se muestra naranja** ni se consultan las clases existentes: puedes desmarcar una casilla ocupada sin advertencia. Tampoco hay advertencia al cambiar de turno/maestro con cambios sin guardar.
- Botones **Guardar Disponibilidad** y **Cancelar**. Guardar envía las casillas y, si todo va bien, muestra «Disponibilidad guardada correctamente» y vuelve a la vista de consulta 1,5 s después.
- **Semántica del guardado**: marcar `disponible=true` crea/actualiza la fila; desmarcar (gris) guarda `false`, que **elimina la fila** de disponibilidad. No hay un tercer estado persistido. Quitar disponibilidad no elimina ni mueve clases ya colocadas.
- **No hay botón «borrar todo» ni selección múltiple.** Para dejar a un maestro sin disponibilidad, entra a Editar, pulsa todas las casillas verdes para pasarlas a gris y guarda. Las grises no se tocan.
- El guardado se hace por peticiones separadas; si falla a mitad, parte de las casillas pueden quedar guardadas y otras no. La pantalla muestra el error; vuelve a guardar o repasa la rejilla.
- Si no hay bloques en el turno: «No hay horarios configurados para este turno»; primero configura Turno-Horario.
- Estados vacíos: sin maestro, «Selecciona un turno y un maestro para configurar su disponibilidad».

**Importar: «Traer disponibilidad de otro semestre»**

- Se importa la disponibilidad de **todos los maestros del turno seleccionado**, no solo del que estás viendo.
- Se elige el **Semestre de origen**; el destino es el turno actual del semestre activo.
- Empareja maestros por nombre y apellidos normalizados, y casillas por **día + hora de inicio**. Copia solo las casillas que no existan en el destino; no sobrescribe lo ya configurado. Lo que no se puede emparejar (maestro que no está en este turno, bloque que no existe o casilla ya configurada) **se salta** y se informa en el resumen.
- El modal muestra el mensaje del servidor y, si hay omisiones, su lista; permanece abierto hasta pulsar **Cerrar**. Si el turno destino no existe, si el origen no tiene un turno homónimo o si no hay disponibilidad, se muestra el error.
- Después de importar se refresca la rejilla del maestro seleccionado.

### 6.3 Disponibilidad de Grupos (`/horarios/disponibilidad-grupo`)

Funciona igual que la de maestros, pero para **grupos**. Requiere semestre activo (si no lo hay muestra «No hay semestre activo»).

**Controles de consulta**

- **Traer de otro semestre**, filtros **Turno** y **Grupo** (solo activos del turno), **Anterior** / **Siguiente** y flechas ←/→, **Editar** y **Recargar**. El grupo se muestra como «nombre - grado° (especialidad)».
- Si no hay grupos: «Sin grupos en este turno». Sin bloques en el turno: «Sin bloques horarios». Sin turno/grupo: «Selecciona un turno para ver sus grupos».

**Rejilla**

- Misma rejilla Lunes–Viernes por horas, sin descansos. **Verde = habilitado**, **gris = no habilitado/no disponible**, **naranja = el grupo ya tiene clase en ese bloque del horario vigente** (prioridad visual). Hay que revisar si editas disponibilidad de un grupo con clases existentes.
- **Atención con la leyenda**: en esta pantalla el texto de la leyenda y del tooltip para la casilla gris dice «Disponible», aunque su significado real es **no habilitado**. El formulario de grupo también rotula el gris como «Disponible». Guía práctica: **verde = habilitado; gris = no habilitado**.
- Contador «Total: N bloques habilitados» (solo `true`). No hay contador de horas ni «última actualización».

**Edición** (`/horarios/disponibilidad-grupo/edit/:id`)

- Campos **Turno \*** y **Grupo \*** (solo activos). La rejilla es cliqueable: verde = habilitado y gris = no habilitado; cada clic alterna solo en local.
- En el formulario de grupo el gris se rotula «Disponible»; entiéndelo como **no habilitado**. El pie muestra «N bloques … N habilitados».
- **Guardar Disponibilidad** guarda; si todo va bien muestra «Disponibilidad guardada correctamente» y vuelve a la consulta con el grupo y turno elegidos tras 1,5 s. **Cancelar** descarta sin preguntar.
- Igual que en maestros: no hay naranja ni advertencia de clases en edición, no hay borrado masivo (deja en gris las casillas verdes y guarda), y el guardado por peticiones separadas no es atómico.
- `false` equivale a eliminar la fila de disponibilidad; no borra clases ya colocadas.
- A esta edición también se llega desde **Horario por Grupo** con el botón **Configurar ahora** cuando el grupo no tiene bloques configurados.

**Importar: «Traer disponibilidad de otro semestre»**

- Importa la disponibilidad de **todos los grupos del turno**; empareja grupos por nombre normalizado y bloques por día + hora de inicio. Si hay dos grupos con el mismo nombre en el turno, se toma el primero; revisa los nombres repetidos antes de importar.
- No sobrescribe casillas configuradas y reporta los grupos/bloques que no pudo emparejar. El resto del funcionamiento (selector de semestre de origen, resultado, **Cerrar**) es igual al de maestros.

> **Disponibilidad y horario vigente**: las clases existentes no se borran al desmarcar disponibilidad. Si desmarcas un bloque que ya tenía clase, la clase sigue en el horario hasta que generes otra versión o la muevas en el tablero. El generador solo tendrá en cuenta los bloques habilitados para futuras generaciones.

---

<a id="generador-ia"></a>
## 7. Generador automático de horarios (IA)

Ruta `/horarios/generador/ia`. Título «Generador IA». Trabaja con la escuela y el semestre activos de la barra lateral y con el **turno** que elijas en la pantalla. Requiere rol ADMIN o COORDINADOR para funcionar. También puedes llegar aquí desde el botón **Salir** del Tablero manual si confirmas que descartas sus cambios.

### 7.1 Qué hace y qué no

- Motor propio (heurística) o motor propio + **asesor IA** opcional. El asesor solo propone el orden de intento de las materias; las reglas duras las valida el motor.
- Lanza varios intentos **independientes** (cada uno parte de cero) y deja disponible el mejor. Mientras corre, la generación se consulta cada 2 s.
- **Generar no cambia el horario vigente.** Para cambiar el horario: **Usar este** en un intento sin problemas (registra en ese momento) o **Aplicar** una corrida guardada. **Guardar corrida** solo guarda una opción, sin tocar el horario.
- La generación vive en memoria del servidor: si el servidor se reinicia mientras genera, el trabajo en curso se pierde. Las corridas guardadas sí persisten.
- Si ya hay una generación viva para la misma escuela/semestre/turno, el servidor devuelve esa misma en vez de crear otra. Hay un máximo configurable de trabajos vivos (por defecto 8); si se llena, se rechaza la nueva generación con un mensaje.

### 7.2 Cabecera y parámetros

- La cabecera indica el estado del asesor: «Asesor IA: clave del servidor» (verde) o «Asesor IA: se pide la clave al elegirlo».
- Si no hay semestre activo: «Selecciona un semestre para generar horarios.».

| Control | Qué hace |
|---|---|
| **Turno** | Lista turnos activos del semestre. No se autoselecciona; elige uno. Sin turno, los demás controles y botones quedan deshabilitados y se muestra «Selecciona un turno para habilitar la generación.». |
| **Motor** | **Motor propio** (heurística) o **Motor propio + asesor IA**. Al elegir asesor IA se abre el diálogo de clave. |
| **Intentos** | Número de intentos, mínimo 1 y máximo 50. Por defecto el valor del servidor (en la instalación habitual, 12). |
| **Segundos por intento** | Tiempo máximo por intento, mínimo 5 y máximo 1800. Por defecto el valor del servidor (habitualmente 500). |
| **Asignar maestros desde el stock** | Interruptor (apagado por defecto). Permite repartir quién imparte cada materia entre los maestros que ya la imparten, en lugar de respetar ciegamente la asignación. |
| **Asignar talleres desde el stock** | Interruptor (apagado por defecto). Permite al motor cambiar el aula entre las aulas del **mismo tipo/taller** asignadas a esas clases, en vez de respetar el aula concreta de la asignación. No convierte un aula normal en taller. |

Las dos banderas son independientes. Con ambas apagadas, el horario se arma tal como está capturado. Los parámetros de pasos máximos e hilos los fija el servidor; no se editan en pantalla.

**Botones**

- **Pre-validar** → «Revisando…»: consulta la validación previa. No es obligatorio para generar.
- **Generar horario** → «Generando…»: lanza la generación. Deshabilitado si ya hay una generación en curso o si no hay turno.
- **Terminar y quedarme con lo mejor**: solo aparece mientras hay un trabajo en cola o en proceso. Deja de lanzar intentos nuevos; el intento en curso termina. No elige ni registra nada por sí solo.
- A la derecha se ve «N de M intento(s) · S s cada uno» cuando hay un trabajo.

### 7.3 Clave del asesor IA

Al elegir «Motor propio + asesor IA» se abre el diálogo **Clave del asesor IA**:

- Texto: la clave se usa solo en esta generación, viaja con la petición y el servidor la descarta al terminar. No se guarda ni se muestra después.
- **Proveedor**: DeepSeek, OpenAI u «Otro (URL propia)».
  - DeepSeek: URL `https://api.deepseek.com/chat/completions`; modelos `deepseek-chat` (chat actualizable) y `deepseek-reasoner` (razonamiento, más lento).
  - OpenAI: URL `https://api.openai.com/v1/chat/completions`; modelos `gpt-4o-mini`, `gpt-4o`, `gpt-4.1-mini`.
  - Otro: campos de texto **URL del endpoint** y **Modelo**.
- **Clave de la API**: si el servidor ya tiene una clave configurada puedes dejarla vacía («vacío = usar la del servidor»). Botón **Ver**/**Ocultar**. Si no hay clave del servidor, escribe `sk-…`.
- **Modelo**: lista según proveedor o texto libre en «Otro».
- **Usar esta clave** (deshabilitado si no hay clave escrita ni del servidor) y **Cancelar** (cierra, borra la clave y vuelve a Motor propio).
- Si usas una URL propia, el servidor debe tenerla en su lista blanca de destinos (solo HTTPS, puerto 443). Si no está permitida, se muestra el error en la banda superior.
- Si el LLM falla, el intento continúa con la heurística del motor.

### 7.4 Pre-validación y diagnóstico de viabilidad

Al pulsar **Pre-validar** se abre (desplegada) la tarjeta «Pre-validación» con estado «sin errores» (verde) o «con errores» (rojo), el número de asignaturas imposibles y el resumen: asignaturas, sesiones, horas demandadas y ventanas legales. Se puede plegar/desplegar pulsando la cabecera.

Cada chequeo aparece con icono de estado (OK, ADVERTENCIA o ERROR) y su texto. Los chequeos incluyen, entre otros:

- **Aulas asignadas**: todas las asignaciones deben tener aula.
- **Disponibilidad de maestros**: maestros con clase que no tienen ningún bloque disponible.
- **Tramos continuos del turno**: materias cuyo patrón pide más horas seguidas que el tramo continuo máximo del turno.
- **Sesiones contra días del turno**: materias que necesitan más sesiones que días tiene el turno.
- **Holgura de bloques por grupo**: grupos que piden más horas que bloques disponibles.
- **Ventanas legales por asignatura**: asignaturas que no caben en ninguna ventana según disponibilidad y patrón.
- **Reparto de maestros**, **Bloques sin ningún maestro posible**, **Cupo real por maestro y grupo**, **Bloques con un solo maestro posible**.
- Las validaciones heredadas: **Grupos activos**, **Asignaciones configuradas**, **Bloques horarios del turno**, **Disponibilidad de grupos**, **Carga total por grupo**, **Horas por materia**, **Compatibilidad maestro ↔ grupo**, **Capacidad horaria de maestros**, **Distribución de horas** y **Carga de aulas**.

Si hay asignaturas sin ventana legal, se listan con materia, grupo, maestro, horas, motivo y, cuando existen, las ventanas. Los motivos habituales: ni grupo ni maestro tienen disponibilidad; el grupo no tiene bloques; el maestro no tiene bloques; no coinciden en ningún bloque del turno; coinciden en N bloques pero no hay un tramo continuo suficiente para el patrón.

La parte de **Viabilidad del reparto de maestros** es solo diagnóstico y no impide generar. Muestra:

- Cabecera con maestros en déficit, horas que no caben, bloques sin maestro posible y grupos ajustados.
- **Maestros en déficit**: tabla Maestro, Horas, Huecos legales, No caben, Grupos, Materias.
- **Bloques sin ningún maestro posible**.
- **Grupos por holgura**: tabla Grupo, Horas, Bloques, Maestros/bloque, Sin maestro, Holgura, Estado; solo enseña los primeros 12 y ofrece **Ver los N grupos** / **Ver solo los más ajustados**.
- **Desbalance entre grupos**, de más a menos ajustado.
- **Qué impide colocar cada hora**: indicadores y tablas **Cupo real por maestro y grupo** (Maestro, Grupo, Horas, Bloques comunes, No caben, Materias, Estado) y **Bloques con pocos maestros posibles** (con 1 o 2 maestros). También con botones para ver todos o solo los justos.

Aunque la pre-validación diga «con errores», puedes generar: el motor intentará colocar lo que pueda y dejará pendientes con su motivo. Lo normal es corregir primero los errores de datos (disponibilidad, aulas, bloques).

### 7.5 Seguimiento de la generación

- Mientras se genera se muestran estado (`EN_COLA`, `EN_PROCESO`, `COMPLETADO`, `ERROR`), segundos transcurridos, mensaje del servidor y, si existe, el error.
- La barra de progreso usa el presupuesto de reloj: `ceil(intentos / hilos) × segundos por intento` (con 3 hilos por defecto). No hay corte anticipado automático: se lanzan todos los intentos planeados salvo que pulses **Terminar y quedarme con lo mejor**.
- **Ocultar intentos / Ver intentos (N)** pliega o despliega la lista de intentos; se ordena del más nuevo al más viejo.
- Mientras hay generación, el menú lateral bloquea la navegación con un aviso, los controles quedan deshabilitados y no se puede pulsar **Usar este** hasta que termine.
- Al terminar: «Terminado en N s · demanda H h» y, si aplica, «terminado por ti».

### 7.6 Ficha de cada intento

Cada intento se muestra como una tarjeta «Intento N», con etiqueta `mejor` si el servidor lo eligió, «en el horario» si ese intento es el que está registrado y una etiqueta roja con el número de problemas si los tiene.

**Botones**

- **Sin pendientes / N pendiente(s)**: despliega la lista de sesiones sin colocar, sus motivos y ventanas legales. Un intento sin pendientes dice «Colocó todas las horas pedidas.».
- **Guardar corrida**: disponible solo si el intento no tiene problemas. Abre un formulario en línea para poner nombre (máximo 120; por defecto «Opción intento N»). **Enter** guarda, **Escape** cancela; botones **Guardar** y **Cancelar**. No toca el horario actual. El nombre es único por semestre.
- **Usar este / Aplicando…**: solo si el intento no tiene problemas, la generación terminó y no hay otro intento ya registrado. **Reemplaza el horario vigente del turno sin pedir confirmación** y solo puede usarse una vez por trabajo. No tiene que ser el intento marcado «mejor». Si hay problemas del intento, aparece la comprobación dura con la lista de qué falla.

**Métricas**

| Métrica | Significado |
|---|---|
| **horas / horasDemandadas** | Horas colocadas frente a horas pedidas. |
| **Tiempo** | Segundos del intento. |
| **Medium** | Puntuación: **más cerca de 0 es mejor** (es 0 o negativa). |
| **Materias completas / totales** | Cuenta asignaciones (no materias únicas) que ya tienen todas sus horas. |
| **Arranques tarde** | Grupo-días con clase que no empiezan en el primer bloque de clase del turno. |
| **Castigo huecos** | Penalización ponderada por huecos intermedios: por grupo-día, `min(4 × huecos, 5)`. No es el número bruto de huecos. |
| **Adyacencias** | Pares de bloques pegados (≤ 5 min) del mismo maestro y grupo con materias distintas. |
| **Sesiones largas pendientes** | Sesiones de 2 o más horas sin colocar. |
| **asesor** | Con qué se generó: `heuristica`, `llm:modelo` o `manual`. |

El **MEDIUM** resume: `−(6 × horas sin colocar + 3 × sesiones largas pendientes + 4 × arranques tarde + castigo de huecos + 3 × adyacencias + 3 × desviación de distribución)`. El criterio del «mejor» intento es: primero sin problemas duros, después más horas colocadas, después menos pendientes y, a igualdad, mayor MEDIUM (más cercano a 0).

Al desplegar los pendientes se ve cada uno con su materia, grupo, maestro, duración, motivo y ventanas legales; ahí se entiende por qué no cupo (por ejemplo, «Sus N ventanas legales están ocupadas.»).

### 7.7 Corridas guardadas

Debajo del generador está la tabla de **corridas guardadas** (propuestas). Es una lista de opciones, no un historial de cambios al horario. El botón **Actualizar** recarga la lista; al elegir un turno arriba, la tabla muestra **solo las corridas de ese turno** (sin turno, todas las del semestre). La lista está ordenada por fecha de creación descendente.

Columnas: **Corrida** (nombre, etiqueta «en el horario» si coincide con el actual, creadoPor · asesor y notas), **Turno**, **Modo**, **Horas**, **Pendientes**, **Huecos**, **Adyacencias**, **Materias**, **Score**, **Tiempo** y **Acciones**.

- **Modo** indica con qué banderas se generó: `maestros`, `talleres`, `maestros + talleres`, `sin stock` o `sin registrar` (corridas antiguas o fotos manuales). Si es una foto manual dice `manual`. El asesor concreto aparece debajo del nombre.
- **Pendientes** cuenta sesiones sin colocar; **Huecos** es el castigo ponderado, no el número bruto; **Materias** cuenta asignaciones completas/totales.
- Estados y acciones:
  - **en el horario**: el horario vigente coincide con la corrida; en Acciones dice «Aplicada». Aun así se puede borrar de la lista (sin tocar el horario).
  - **Aplicable**: botón **Aplicar** (→ Aplicando…).
  - **No aplicable**: muestra el motivo (tiene problemas duros, está incompleta porque faltan bloques, o no tiene bloques).
  - **Borrar** (papelera; «Borrar de la lista (no toca el horario)») con confirmación. Borrar una corrida aplicada no deshace el horario: solo quita la opción.

**Aplicar**: abre «Aplicar al horario vigente» con el resumen y la advertencia roja «El horario que hay ahora en esos grupos se pierde». Al confirmar reemplaza el horario del turno por la corrida. La tabla puede seguir mostrando «Aplicar» hasta pulsar **Actualizar**; el mensaje de éxito se muestra en el bloque de corridas.

**Borrar**: modal «Confirmar eliminación»; «¿Estás seguro de que quieres borrar esta corrida de la lista de opciones?»; el horario vigente no se toca.

La comparación entre corridas es visual: mismas métricas en columnas; el sistema no calcula diferencias ni marca automáticamente una «ganadora».

### 7.8 Cómo dejar un horario aplicado (resumen)

1. Elige el turno y pulsa **Pre-validar**; corrige catálogos o disponibilidad si hay errores.
2. Decide motor, intentos, segundos y banderas.
3. Pulsa **Generar horario** y espera (o pulsa **Terminar y quedarme con lo mejor** si ya te sirve lo que va).
4. Revisa las tarjetas de intentos: horas, pendientes, problemas, MEDIUM, etc. Despliega pendientes si hay.
5. Si quieres conservar una opción para comparar: **Guardar corrida** y ponle nombre.
6. Cuando tengas el horario que quieras, pulsa **Usar este** en su intento (reemplazo inmediato), o guarda la corrida y pulsa **Aplicar** con confirmación.
7. Revisa las vistas por grupo/maestro/aula y exporta reportes. Si después editas a mano y quieres conservar una foto, usa **Guardar corrida** en el Tablero manual.

---

<a id="tablero-manual"></a>
## 8. Tablero manual de horarios

Ruta `/horarios/generador/manual`. Título «Tablero manual de horarios». Sirve para acomodar el horario **arrastrando pines** (un pin = una hora de clase), sin pasar por el generador IA. Usa la escuela y el semestre activos; el turno se elige en la propia pantalla. Requiere rol ADMIN o COORDINADOR para funcionar.

**Cabecera**

- Insignia de borrador: «N cambio(s) sin guardar» o «Sin cambios pendientes».
- **Actualizar** (recarga tablero y estadísticas; no limpia el borrador ni pregunta).
- **Guardar corrida** (foto del horario actual como corrida; no incluye el borrador).
- Selector **Turno:** (los turnos del semestre; al cambiarlo se borra el borrador **sin confirmación**).
- Botones de vista: **Maestros × Semana** (vista por defecto) y **Grupos × Horas**. Cambiar de vista no pierde el borrador.

**Botones del borrador**

| Botón | Qué hace |
|---|---|
| **Comprobar** | Envía la tanda en modo solo validación, sin guardar. Si es válida: «Tanda válida: X por colocar, Y por mover, Z por quitar» y el borrador sigue. Si hay problemas: «No se aplicó ningún cambio: N problema(s) por resolver» y la lista. |
| **Deshacer** | Quita el último cambio del borrador local. |
| **Descartar** | Pide confirmación si hay cambios («¿Descartar N cambio(s) sin guardar?») y vacía el borrador. |
| **Salir** | Si hay cambios pide confirmación; al aceptar navega al Generador IA. |
| **Guardar** | Envía y aplica la tanda completa al horario. Si hay errores no aplica **ningún** cambio y muestra los problemas para que corrijas; el borrador sigue disponible. |

Cada cambio se muestra como una etiqueta `COLOCAR` (verde), `MOVER` (ámbar) o `QUITAR` (rojo) con su detalle y una **×** para quitar ese cambio del borrador. Al cerrar o recargar la pestaña con cambios, el navegador avisa.

**Caja «Bloque de materias no asignadas»**

- Franja fija arriba con los pines de las horas que faltan por colocar. Se pliega con **Mostrar (N) / Ocultar**; empieza cerrada y se abre sola cuando aparecen pendientes.
- Los pines se agrupan por grupo. Cada pin pendiente es una hora que falta de una asignación activa (si una asignación pide 4 horas y lleva 2 colocadas, quedan 2 pines).
- Mientras arrastras un pin del tablero, la caja se pone roja para indicar que puedes soltarlo allí; soltar en la caja **quita** la clase (la manda a pendientes).
- Si no hay pendientes: «Todas las horas del turno están colocadas.».

**Vista Maestros × Semana**

- Renglones = maestros del turno; columnas = días (lunes a viernes) y sus bloques de clase. Los descansos no forman casillas.
- Cada fila muestra apodo/nombre y horas actuales. Se excluyen maestros inactivos salvo que tengan clases colocadas (se marcan «inactivo»).
- Las casillas **verdes** indican que el maestro tiene disponibilidad en ese bloque. Una casilla vacía tiene borde punteado. Durante un arrastre se ilumina en azul la casilla bajo el cursor.
- Arrastra un pin solo hasta otra casilla de **su mismo maestro**. El tablero avisa si intentas soltarlo en otro renglón, si el maestro ya tiene clase en ese bloque o si el grupo ya tiene clase en ese bloque. No comprueba en cliente la disponibilidad, el aula ni el exceso de horas: eso lo valida el servidor al Comprobar/Guardar.
- El pin colocado se dibuja como una marca rectangular con el color y patrón del grupo; sin texto visible. Al pasar el cursor hay tooltip con los datos.

**Vista Grupos × Horas**

- Filas = bloques por día; columnas = grupos ordenados por grado y nombre. La cabecera de cada grupo muestra color/patrón y `colocadas/requeridas`; si faltan, en rojo «· faltan N».
- Un pin solo se puede soltar en la **columna de su mismo grupo** y en una casilla libre. Si la casilla ya tiene clase, primero hay que quitar la clase (arrastrarla a la caja).
- Los pines son chinchetas con la clave/nombre corto de la materia y el apodo del maestro; tooltip con datos completos. El aula de un pin en borrador se muestra «por asignar»: al guardar, el servidor elige el aula.

**Colores, choques y leyenda**

- Cada grupo tiene color y patrón (8 colores × 3 patrones: sólido, diagonal, cruz) según su posición en la lista ordenada del turno. La leyenda muestra color y patrón de cada grupo.
- La comprobación local marca con **anillo rojo** los pines que comparten bloque con el mismo maestro, el mismo grupo o la misma aula. Aviso: «N pin(es) en choque (mismo maestro, grupo o aula en el mismo bloque)». Es solo una ayuda visual: el servidor valida todo al guardar.
- Símbolos de la leyenda: colocado, sin colocar (caja), en choque, en borrador (sin guardar), casilla punteada = hueco libre, verde = el maestro tiene disponibilidad.

**Estadísticas**

La tarjeta «Estadísticas · {turno}» se calcula sobre el **horario guardado**, no sobre el borrador, y se recalcula al guardar. Mismas fórmulas y pesos que el generador IA.

| Tarjeta | Qué muestra |
|---|---|
| **Cobertura** | Porcentaje y `horas colocadas / demandadas`. |
| **Materias** | `completas / totales` (asignaciones). |
| **Pendientes** | Horas que faltan y número de asignaturas pendientes (lista resumida a 12). |
| **Problemas** | Choques y repetidas: choques grupo/maestro/aula, materias repetidas el mismo día, clases en descanso, exceso de horas sobre lo contratado. |
| **Huecos** | Número bruto de bloques libres intermedios entre la primera y la última clase de cada grupo-día. No es el castigo ponderado de la tabla de corridas IA. |
| **Arranques tarde** | Grupo-días que no empiezan en el primer bloque de clase del turno. |
| **Adyacencias** | Pares pegados del mismo maestro y grupo con materias distintas; con la lista de apodos en el tooltip. |
| **MEDIUM** | Mismo score negativo del generador; más cerca de 0 es mejor. |

**Guardar corrida desde el tablero**

- Botón **Guardar corrida** abre «Guardar el horario como corrida». Guarda una **foto del horario persistido actual**, no del borrador: si hay cambios sin guardar, no se incluyen.
- Campos **Nombre de la corrida** (obligatorio, máximo 80; por defecto «Edición manual dd/MM HH:mm») y **Notas (opcional)** (máximo 400, por ejemplo «Ajustes de Pedro del miércoles»).
- Botones **Cancelar** y **Guardar**. El mensaje de éxito indica el nombre, bloques y horas; puedes cerrar el modal. En la lista de corridas del Generador IA aparecerá con Modo `manual`.

**Qué valida el servidor al guardar**

- El bloque destino debe pertenecer al turno del grupo; el grupo y el maestro deben estar libres; ambos deben tener disponibilidad marcada como disponible en ese bloque; y no se pueden superar las horas contratadas de la asignación.
- El **aula** la decide el servidor al guardar: conserva el aula preferida de la asignación si está libre y es del turno; si no, elige una libre del turno prefiriendo el mismo tipo (taller/no taller) y, si no hay, cualquiera libre. Si no hay aula libre, rechaza.
- Puedes encadenar quitar y colocar en la misma tanda; se valida de forma progresiva. Todo o nada: si un cambio falla, no se aplica ninguno.
- El validador manual **no comprueba expresamente** todas las reglas del generador (por ejemplo, la repetición de una materia el mismo día o el patrón de distribución). Puede dejar un horario con «Problemas > 0»; si luego lo guardas como corrida, puede quedar «No aplicable». Revisa las estadísticas después de guardar.
- No hay bloqueo de edición concurrente ni control optimista: si otra persona cambia el horario mientras tanto, el servidor revalida contra el estado que tenga en ese momento.

> **Advertencia**: los movimientos manuales viven en el horario vigente. Si después alguien aplica otra corrida IA, el horario manual se reemplaza. Antes de aplicar algo distinto, usa **Guardar corrida**; después podrás volver a esa foto desde la lista de corridas del Generador IA. El borrador no se guarda al cambiar de turno, vista o al pulsar Actualizar; solo **Deshacer**, **Descartar** o **Guardar** afectan al borrador.

---

<a id="vistas"></a>
## 9. Vistas de consulta

Las tres vistas muestran el **horario vigente** del semestre activo. Son de solo consulta: no editan ni guardan. Cada una tiene su filtro de turno y un selector del sujeto (grupo, maestro o aula). Los turnos y sujetos que ofrecen son los **activos**.

**Matriz semanal común**

- Columnas: **Hora**, **Lunes**, **Martes**, **Miércoles**, **Jueves** y **Viernes**. Sin sábado ni domingo.
- Cada fila es un bloque del turno; la columna Hora muestra inicio y fin en `HH:MM`. Los bloques de **descanso** se pintan en ámbar con la palabra «Descanso» ocupando todas las columnas de días.
- Cada celda con clase muestra la **clave de la materia** en grande y un dato secundario (según la vista). El color de fondo/borde es el de la materia; no hay una leyenda de colores.
- Al pasar el cursor sobre una clase se ve un tooltip con el **nombre del maestro**.
- Una celda vacía muestra un guion. Si hay más de una clase en el mismo día y hora, la celda se pinta en rojo con «N solapadas» (y el detalle de cada una); esto no debería ocurrir con los datos y restricciones correctos.
- **Recargar** vuelve a pedir los datos de la vista. Las flechas **←** / **→** del teclado cambian al elemento anterior/siguiente (salvo que el foco esté en un campo). También hay botones **Anterior** / **Siguiente**, contador «posición de total» y «Total de clases: N».

### 9.1 Vista Grupos — «Horario por Grupo» (`/vistas/grupo`)

- Filtro **Filtrar por Turno**: opción «Todos los turnos (N grupos)» y cada turno activo con su número de grupos. Al entrar se preselecciona el primer turno activo; «Todos» permite recorrer todos los grupos activos.
- Selector **Grupo**: opciones «nombre - grado° turno» con especialidad entre paréntesis si existe. Se preselecciona el primer grupo disponible.
- Validación de disponibilidad: verde «N bloques configurados para este grupo», o amarillo «Este grupo no tiene bloques configurados» con el botón **Configurar ahora** que abre la edición de disponibilidad del grupo. Si se consultó y falló, no se muestra franja.
- Cabecera del grupo: inicial, nombre, «grado° - turno», **Anterior**/**Siguiente**, posición, total de clases. Las flechas del teclado cambian de grupo.
- En cada celda: clave de la materia + **aula**; el maestro solo en el tooltip.
- Si no hay horario: «Este grupo aún no tiene horario generado.» y tarjeta «No hay horario generado»; si no hay disponibilidad, ofrece configurarla. Sin semestre activo: «No hay semestre activo».
- Si la petición de horario falla se registra en consola y la pantalla queda como si no hubiera horario; no hay error rojo específico.

### 9.2 Vista Maestros — «Horario de Maestros» (`/vistas/maestro`)

- Selector **Turno** (solo activos; se preselecciona el primero) y **Maestro** (dependiente del turno, nombre con título). Muestra «Sin maestros en este turno» o «Este turno no tiene maestros asignados» cuando corresponde.
- Cabecera del maestro: inicial, nombre con título, turno; **Anterior**/**Siguiente**; posición y total de clases. Flechas del teclado.
- En cada celda: clave + **aula · grupo**. Tooltip con el maestro (aunque es el propio contexto de la vista).
- Con turno y maestro pero sin clases, **se muestra la matriz vacía con «Total de clases: 0»**; no hay un texto de «sin horario generado». Si no hay bloques o falta el maestro/turno muestra «No hay bloques para mostrar» con el motivo.
- Error de carga del horario: «Error al cargar el horario del maestro».

### 9.3 Vista Aulas — «Horario de Aulas» (`/vistas/aula`)

- Selector **Turno** (activos; se preselecciona el primero) y **Aula** del turno (nombre, edificio y piso si existen). Solo aulas activas.
- Cabecera del aula: inicial, nombre, edificio (o «Sin edificio»), piso si existe, turno; **Anterior**/**Siguiente**; posición y total de clases. Flechas del teclado.
- En cada celda: clave + **grupo**. Tooltip con el maestro.
- Con aula y bloques, la matriz se muestra aunque esté vacía («Total de clases: 0»). Si faltan bloques o aula: «No hay bloques para mostrar» con el motivo.
- Error de carga del horario: «Error al cargar el horario del aula».

### 9.4 Diferencias entre las vistas

| Aspecto | Grupos | Maestros | Aulas |
|---|---|---|---|
| Sujeto | Grupo | Maestro | Aula |
| Filtro de turno | «Filtrar por Turno», con «Todos los turnos» | «Turno», sin «Todos» | «Turno», sin «Todos» |
| Dato secundario de la celda | Aula | Aula · Grupo | Grupo |
| Cabecera | grado y turno | título/nombre y turno | edificio, piso y turno |
| Disponibilidad | Valida y enlaza «Configurar ahora» | No | No |
| Sin horario | Aviso explícito «no tiene horario generado» | Matriz vacía (guiones) si hay bloques | Matriz vacía (guiones) si hay bloques |
| Error de carga de horario | Silencioso | «Error al cargar el horario del maestro» | «Error al cargar el horario del aula» |

> La **Vista Grupos** («Horario por Grupo») no es el **Reporte de Horarios por Grupo**: la vista muestra un solo grupo elegido; el reporte (sección 10.1) arma todos los grupos con horario de un turno, con botones de exportación.

---

<a id="reportes"></a>
## 10. Reportes

Los tres reportes usan el semestre activo y tienen como único filtro sustantivo un **Turno**. El selector no se preselecciona: hay que elegirlo. Si no hay semestre activo, algunos muestran un aviso y otros pueden quedarse cargando (ver limitaciones). Todos son de consulta y exportan a PDF y Excel.

### 10.1 Reporte de Horarios por Grupo (`/reportes/horario-grupos`)

Informe **masivo**: muestra una tarjeta por cada grupo **activo** del turno elegido que tenga al menos una clase, ordenadas por grado y nombre. No es la vista de un grupo. Encabezado: «Semestre: … · nombre de la escuela».

**Controles**

- **Recargar** (recarga turnos, grupos, horarios y bloques), **Imprimir** (impresión nativa del navegador), **Guardar PDF** y **Exportar Excel**. Las exportaciones se deshabilitan si no hay grupos con horario.
- **Turno:** selector con «Todos los turnos» y los turnos activos; a la derecha, «N grupos con horario».
- **Muy importante**: la opción «Todos los turnos» **no agrega todos los turnos**; con ella no se muestra ni exporta nada y aparece «Elige un turno» / «Selecciona un turno para ver el reporte.». Elige siempre un turno concreto. Sin grupos en ese turno: «Sin horarios generados».
- No hay filtros por especialidad, grado, grupo, aula o maestro ni búsqueda.

**Contenido en pantalla**

- Por cada grupo: título «nombre — turno», especialidad si existe, insignia roja con «N solapamiento(s)» si hay, y «N clases».
- Matriz semanal (lunes a viernes), con descansos, colores, claves y aula; el maestro aparece en el tooltip.
- Tabla **Materias y maestros asignados** con columnas **Clave**, **Materia**, **Maestro**, **Aula** y **Horas/sem**. Una fila por asignación (grupo-materia-maestro-aula): si una asignación se repartió en varias aulas, se muestra una fila con el desglose «Aula A (1), Aula B (2)…»; si hay varias asignaciones de la misma materia pueden aparecer varias filas. Al pie, **Total de horas**.
- Las horas son la cantidad de bloques colocados por asignación, no minutos ni las horas configuradas teóricas.

**Exportaciones**

- **Guardar PDF**: carta vertical, una página nueva por grupo, encabezado con escuela, semestre y título, matriz y resumen (en el PDF el resumen omite la columna «Clave» y no imprime colores). Pie con fecha local y «Página X de Y». El código agrega una página sobrante al final; es normal verla (ver limitaciones).
- **Exportar Excel**: archivo `horarios-grupos-{semestre}.xlsx` con tres hojas: **Resumen** (escuela, semestre, turno, fecha, y por grupo: #, Grupo, Grado, Turno, Especialidad, Total clases, Total horas), **Materias y maestros** (Grupo, Grado, Turno, Clave, Materia, Maestro, Aula, Horas/semana) y **Detalle clases** (Grupo, Grado, Turno, Especialidad, Día, Hora inicio, Hora fin, Materia, Clave, Maestro, Aula).
- **Imprimir** usa la impresión del navegador: oculta la barra lateral, la barra de herramientas y el filtro; imprime solo las tarjetas de los grupos del turno elegido, con el encabezado institucional propio de impresión y los colores. No fija tamaño de papel ni saltos forzados.

### 10.2 Reporte Cerebro (`/reportes/cerebro`)

Subtítulo: «Por especialidad, grado, materia, horas y quién la imparte por grupo · {semestre}». No es una matriz de días/horas: es una tabla académica por **especialidad → grado → materia**, con columnas para los grupos de ese grado.

**Controles**

- **Turno:** (selector sin preselección; sin opción «Todos»). A la derecha, «N materias» (cantidad de materias cargadas del semestre, no las que muestra el reporte).
- **Guardar PDF** y **Exportar Excel**, habilitados al elegir turno. No hay botón de imprimir ni de recargar.
- Sin turno: tarjeta «Elige un turno». Con turno y sin clases: «No hay clases en el horario vigente para estos grupos.».

**Cómo se lee**

- Agrupa por **especialidad** (tarjeta por especialidad) y, dentro, **grado** («Grado de Semestre N»); una fila por **clave de materia** y una columna por **grupo** del grado.
- En cada celda de grupo aparece el **apodo** del maestro si existe; si no, el nombre completo. Si en el mismo grupo y materia intervienen varios maestros, sus textos se separan con coma.
- **Horas**: es la carga semanal del catálogo de la materia (`horasSemana`), no las horas colocadas ni las de la asignación. El **Total de horas** de cada bloque suma esas horas de las materias listadas.
- Solo aparecen materias que ya tienen al menos una clase en el horario vigente del turno. Una celda vacía significa que esa materia no aparece programada en ese grupo; **el reporte no lista materias ausentes ni sirve para detectar asignaciones pendientes**. Los grupos sin especialidad se agrupan como «(sin especialidad)».
- La especialidad y el grado se toman de las filas del horario vigente (solo versión actual); no de un catálogo independiente.

**Exportaciones**

- **Guardar PDF**: `reporte_cerebro_{semestre}.pdf`; carta vertical; encabezado institucional en cada página; página nueva por especialidad; título de grado y tabla Materia / Horas / grupos; total de horas por grado. No imprime el turno ni la fecha. Si el turno no tiene clases, genera un PDF solo con encabezado.
- **Exportar Excel**: `reporte_cerebro_{semestre}.xlsx`; una hoja por especialidad (nombre saneado/recortado a 31 caracteres) con el mismo contenido; **no incluye totales**, ni escuela/semestre/turno/fecha. Si no hay secciones puede fallar o quedar vacío; mejor exporta con datos.
- No hay botón de impresión nativa; si usas Ctrl+P, se imprimen las tarjetas sin título ni filtros (están marcados como no imprimibles), sin cabecera institucional de papel.

### 10.3 Reporte Asignación (`/reportes/asignacion`)

Subtítulo: «Maestros y materias que quedaron en el horario vigente · {semestre}». **No es un volcado de las asignaciones capturadas**: se deriva de las clases efectivamente colocadas en el horario vigente del turno.

**Cómo se arma**

- Agrupa las clases por **maestro + materia + grupo** (usa el maestro de la clase, no necesariamente el titular de la asignación; el aula no interviene). Si un mismo maestro imparte la misma materia al mismo grupo en varias aulas o asignaciones, se suma en un solo renglón.
- **Horas** = número de bloques colocados (una fila de horario = 1); no es una duración en minutos. Solo hay filas de asignaturas con clases colocadas; las pendientes no aparecen. Si cambió el maestro de algunas clases, aparecen filas separadas por maestro.
- No incluye grado, aula, día ni hora.

**Controles**

- **Turno:** obligatorio y sin preselección; contador «N renglones». Botones **Guardar PDF** y **Exportar Excel**, habilitados al elegir turno (aunque no haya clases). Sin turno: «Elige un turno». Con turno y sin clases: la tabla aparece vacía con «Total de horas 0» y el aviso «El horario vigente de este turno no tiene clases colocadas.».
- No hay filtros adicionales, ni búsqueda, ni Recargar.

**Tabla**

Columnas **Maestro**, **Materia**, **Especialidad**, **Grupo**, **Horas**; cabecera «Asignaciones · {turno}» y resumen «N registro(s) · M maestro(s) · H horas»; fila final **Total de horas**. Orden: maestro, materia, grupo. La especialidad vacía muestra «(sin especialidad)».

**Exportaciones**

- **Guardar PDF**: `reporte_asignacion_{semestre}.pdf`; carta vertical; encabezado repetido con escuela, semestre, título y «Turno: …»; tabla igual a la pantalla y Total de horas; puede repartirse en varias páginas. Con cero clases genera un PDF con tabla vacía y total 0.
- **Exportar Excel**: `reporte_asignacion_{semestre}.xlsx`, una hoja **Asignaciones** con título, «Semestre … · Turno …», encabezados y total. No incluye escuela, fecha, grado ni aula.
- No hay botón de imprimir; si se usa Ctrl+P, la cabecera con los botones puede salir impresa (ver limitaciones).

### 10.4 Cuadro comparativo de los reportes

| Pregunta que responde | Reporte de Horarios por Grupo | Reporte Cerebro | Reporte Asignación |
|---|---|---|---|
| ¿Cómo está armado cada grupo en la semana? | Sí: matriz por grupo, aula y maestro | No | No |
| ¿Qué materias/horas por especialidad y grado? | Secundario | Sí | No |
| ¿Quién imparte qué materia a qué grupo y cuántas horas colocadas? | Resumen por asignación | Por grupo, con apodo | Sí, por maestro + materia + grupo |
| Filtro | Turno (obligatorio aunque exista «Todos los turnos») | Turno | Turno |
| Incluye aula | Sí | No | No |
| Incluye días y horario | Sí | No | No |
| PDF | Una página por grupo; página final sobrante | Una página por especialidad | Listado continuo |
| Excel | 3 hojas (Resumen, Materias y maestros, Detalle clases) | 1 hoja por especialidad | 1 hoja (Asignaciones) |
| Botón Imprimir | Sí | No | No |
| Exporta con datos vacíos | No (botones deshabilitados) | Sí (PDF solo cabecera; Excel puede fallar) | Sí (documento vacío con total 0) |

---

<a id="inicio"></a>
## 11. Inicio y manual integrado

- **Dashboard** (`/` o `/dashboard`): muestra el emblema del sistema, el saludo «Bienvenidos al Sistema» y la tarjeta **Manual del administrador** (si tu rol es ADMIN) o **Manual del coordinador** (para cualquier otro rol). El botón **Abrir manual** lleva a la pantalla Manual.
- **Manual** (`/manual`): reúne las secciones según tu rol. Tiene un índice de contenido, enlaces **Ir a la pantalla** en cada sección, botones **Volver al dashboard** e **Imprimir o guardar en PDF**. Los controles no salen al imprimir. La versión visible («Versión administrador» o «Versión coordinador») la decide tu rol.
- La pantalla Manual es una guía resumida integrada en el sistema. **Este documento en Markdown es la referencia detallada** de funcionamiento y opciones.
- El footer recuerda que si algo no coincide con la pantalla, se avise al administrador: el manual se actualiza con cada versión del sistema.

---

<a id="buenas-practicas"></a>
## 12. Buenas prácticas de administración

- **Elige primero el semestre y el turno correctos.** Casi todos los datos que ves y editas dependen del semestre activo de la barra lateral y del turno seleccionado en la pantalla. Un error muy común es creer que un grupo «desapareció» cuando solo está en otro turno o en un semestre inactivo.
- **Da permisos con el mínimo necesario.** Los roles se asignan por escuela. Un usuario puede ser COORDINADOR en una y MAESTRO en otra. No entregues cuentas ADMIN si basta COORDINADOR.
- **Desactiva en lugar de eliminar.** Desactivar conserva el historial y evita bloqueos por dependencias. Si un usuario deja la institución, desactívalo; si no quieres que un maestro o grupo se use, desactívalo.
- **No te desactives a ti mismo desde Editar Usuario.** La tarjeta de la lista tiene una protección; el formulario no. Asegúrate de tener otro administrador activo antes de cambiar tu propio rol, tus asignaciones o tu estado.
- **Comunica los cambios de acceso.** Después de cambiar roles, escuelas o contraseñas, el usuario debe cerrar sesión y volver a entrar. Cambiar la contraseña de otro usuario invalida todas sus sesiones.
- **Revisa la política de contraseñas antes de crear usuarios.** No se aceptan contraseñas obvias ni secuencias. El correo es opcional, pero sin correo el usuario no puede recuperar su contraseña por su cuenta.
- **Pre-validar antes de generar.** Corrige disponibilidad, aulas, patrones imposibles y horarios sin maestros antes de lanzar una generación larga. La pre-validación no impide generar, pero ahorra tiempo.
- **Guarda corridas antes de cambios grandes.** Una corrida es una foto de la propuesta; el botón **Guardar corrida** del tablero guarda el horario persistido (no el borrador). Te permite volver a una versión anterior desde el generador. **Las corridas no sustituyen los respaldos de la base de datos**; los respaldos los gestiona la operación del servidor.
- **Aplicar reemplaza, no fusiona.** **Usar este** en un intento o **Aplicar** una corrida reemplaza el horario vigente de los grupos del turno. Si tenías ajustes manuales, guárdalos como corrida antes de aplicar otra cosa.
- **No dejes el tablero abierto con un borrador.** Cambiar de turno, vista o pulsar Actualizar no guarda; cambiar de turno sí descarta el borrador. Cierra o guarda antes de irte.
- **Revisa las métricas, no solo la cobertura.** Un horario puede tener todas las horas colocadas y aun así tener huecos, arranques tarde, muchas adyacencias o problemas. El MEDIUM más cercano a 0 es mejor. Usa las vistas y reportes para revisar el resultado.
- **El «Reporte Cerebro» no sirve para detectar materias sin cubrir.** Solo muestra materias con clases colocadas. Para ver pendientes usa las métricas del generador o la lista de horas sin asignar.
- **En los reportes, elige un turno concreto.** En «Reporte de Horarios por Grupo», la opción «Todos los turnos» no agrega nada; hay que seleccionar un turno.
- **Revisa la versión desplegada** en el pie de la barra lateral (pasa el cursor para ver commit y fecha) antes de reportar una incidencia. Si algo se ve raro tras un despliegue, confirma que el contenedor sea el nuevo.
- **Cierra sesión en equipos compartidos.** La sesión dura hasta 24 h; cerrar sesión revoca los tokens en el servidor. No dejes un navegador con tu cuenta ADMIN abierto.
- **Los cambios de paleta y tema son solo de este navegador**, no de tu cuenta ni de la escuela. No afectan a otros usuarios.

---

<a id="problemas"></a>
## 13. Problemas frecuentes

| Situación | Qué revisar |
|---|---|
| **No aparece nada en un catálogo o está vacío** | ¿Hay semestre activo elegido en la barra lateral? ¿Elegiste un turno activo en la pantalla? ¿El registro está activo? ¿El filtro o la búsqueda lo ocultan? Pulsa **Recargar**. |
| **No veo una pantalla en el menú** | Tu rol en la escuela activa no tiene ese menú asignado en Rol-Menú, o el menú está inactivo o sin padre. Pide al administrador que revise Rol-Menú y vuelve a iniciar sesión si cambiaron tu rol. |
| **Puedo abrir una pantalla pero las acciones fallan o la lista sale vacía** | El menú solo controla lo visible; el servidor exige el rol adecuado. Las escrituras de catálogos y horarios requieren ADMIN o COORDINADOR. Cierra sesión y entra de nuevo si te cambiaron el rol. |
| **No llega el correo de recuperación** | ¿El usuario tiene correo capturado? ¿Está bien escrito? Revisa spam. Si el servidor no tiene el correo saliente configurado, ningún enlace llega; mientras tanto, cambia la contraseña desde **Editar Usuario**. |
| **El usuario no puede entrar** | ¿Está la cuenta activa? ¿La asignación escuela-rol está activa? ¿La vigencia sigue vigente? ¿Olvidó su contraseña? ¿Se bloqueó por 5 intentos fallidos (15 min)? Un ADMIN con fecha vencida no se bloquea por vigencia. |
| **Me cambié a ADMIN/COORDINADOR pero no veo las opciones** | Cierra sesión y vuelve a entrar; los roles y el menú no se refrescan en la sesión en curso. |
| **El sistema no deja guardar una asignación: distribución inválida** | Escribe los números con comas y sin espacios (`2,1`, `1,1,1`, `2,2`) y comprueba que sumen exactamente las horas. Si no necesitas patrón, deja el campo vacío. |
| **Quedaron horas pendientes en una corrida** | Mira las pendientes del intento y la pre-validación: disponibilidad sin capturar (la causa más común), grupo/maestro que no coinciden en ventanas, patrón más largo que el tramo continuo, falta de aulas o exceso de carga. Corrige los datos y vuelve a generar. |
| **No puedo aplicar una corrida** | Revisa el estado en la tabla: «No aplicable» indica problemas duros, que está incompleta o que no tiene bloques. Una corrida guardada del tablero con «Problemas» también puede quedar no aplicable. |
| **La lista de corridas aún muestra «Aplicar» después de aplicarla** | Pulsa **Actualizar** en la sección de corridas. La marca «en el horario» se recalcula comparando con el horario actual. |
| **No aparece un maestro, grupo, materia o aula en un selector** | Solo se ofrecen registros activos del turno seleccionado (algunos selectores cargan los primeros 100). Revisa estado, turno, semestre y búsqueda. |
| **Se perdieron mis cambios del tablero manual** | El borrador se descarta al cambiar de turno o al pulsar Descartar/Salir; Actualizar no lo guarda. Revisa si guardaste una corrida antes. |
| **No puedo eliminar un registro** | Tiene dependencias (asignaciones, disponibilidad, horarios, grupos, etc.). El mensaje dice cuáles; quítalas primero o desactiva el registro en lugar de eliminarlo. |
| **Una pantalla se queda cargando indefinidamente** | Comprueba que haya un semestre activo. Reporte Cerebro, Reporte Asignación y Turno-Horario son propensos a quedarse cargando si no lo hay. Elige un semestre activo y recarga. |
| **Una vista o reporte no muestra el horario que esperaba** | Confirma escuela, semestre y turno; para ver el resultado hay que haber aplicado una corrida o guardarlo en el tablero. Generar por sí solo no cambia el horario. |
| **«Reporte de Horarios por Grupo» no muestra nada** | Elegiste «Todos los turnos»: esa opción no agrega turnos. Selecciona un turno concreto. |
| **No puedo vaciar la disponibilidad de un maestro o grupo de una vez** | No hay botón de borrado total. Entra a Editar, pasa todas las casillas verdes a gris y guarda; las grises no se tocan. |
| **El contador de disponibilidad no coincide con lo que veo** | En la vista de maestros puede incluir registros de otros semestres; las casillas naranjas con bandera disponible también suman. La «última actualización» es la hora de la pantalla, no una marca del servidor. |
| **Cambié mi contraseña y me sacó de la sesión** | Es lo esperado: cambiar la contraseña revoca todas las sesiones de la cuenta. Vuelve a iniciar sesión. |
| **Una pantalla de catálogo se queda en blanco tras un error** | Varias cargas de listado no muestran el error y dejan la lista vacía. Pulsa **Recargar** o recarga la página; si persiste, comunica a soporte la pantalla, escuela, semestre, turno y la versión del pie de la barra lateral. |

---

<a id="limitaciones"></a>
## 14. Comportamientos conocidos y limitaciones

Esta sección reúne particularidades de la versión actual que conviene conocer para no interpretar mal lo que se ve. Algunas son limitaciones funcionales; otras, detalles de la interfaz.

### 14.1 Sesión, permisos y menús

- **Los cambios de rol/escuela no se aplican a la sesión abierta:** el menú y los permisos se basan en la sesión; cierra sesión y vuelve a entrar.
- **El menú visible no equivale a permiso:** se puede asignar una pantalla a un rol que, al llamar al servidor, reciba 403. Los permisos de escritura de catálogos y horarios son ADMIN o COORDINADOR; ADMIN es el único que administra usuarios, escuelas, roles y menús.
- **El menú lateral usa los roles de la escuela activa, pero el guard de rutas y las reglas del servidor usan los roles acumulados del JWT.** Esto solo importa si un usuario tiene roles distintos en varias escuelas: puede ver una entrada o una ruta que luego el servidor no le permita; ante la duda, cierra sesión y entra con la escuela correcta.
- **Cambios en Rol-Menú o Menús** se ven al navegar a otra pantalla o recargar; no siempre al instante.
- **Una escuela recién creada** no aparece para el administrador creador hasta que exista una asignación usuario-escuela-rol y vuelva a iniciar sesión; solicita apoyo de soporte para ese primer acceso.
- **Un usuario sin ninguna asignación** puede guardarse, pero no podrá iniciar sesión. Asegúrate de asignarle al menos una escuela y un rol activos.
- **El correo es opcional:** sin correo no hay recuperación de contraseña. La pantalla de recuperación y el envío dependen de que el servidor tenga SMTP configurado.
- **La pantalla de restablecer contraseña muestra un mínimo de 7 caracteres**, pero el servidor exige la política completa de 12–128 y composición; si escribes una contraseña de 7–11 verás el error del servidor.
- **La vigencia no se aplica a ADMIN**, solo a los demás roles.

### 14.2 Catálogos, formularios y eliminación

- **El interruptor «Materia activa» del formulario de materia no se guarda** (ni al crear ni al editar). Usa el botón de activar/desactivar de la fila del listado.
- **La papelera de la foto de un maestro no la elimina en el servidor** al guardar la edición: solo la quita de la vista. Sube una foto nueva si quieres cambiarla; para borrarla, avisa a soporte.
- **Al volver de un formulario se pierden filtros:** Maestros pierde el turno, Grupos también; ningún formulario conserva la página. Vuelve a elegir el turno/filtro si el listado aparece sin datos.
- **En Ayuda de Distribución de la asignación aparecen ejemplos sin comas (`111`, `21`)** que no funcionan como se sugiere. Escribe siempre con comas y sin espacios: `1,1,1`, `2,1`, etc. El campo admite comas sobrantes en el cliente, pero el servidor las rechaza; si el patrón no es válido, no se guarda.
- **El formulario de Turno no muestra el semestre**: usa el semestre activo. Si no hay semestre activo puede crearse un turno «Sin semestre»; evítalo seleccionando primero el semestre.
- **Los tipos de espacio nuevos no se crean automáticamente al crear un turno**: hay que darlos de alta en Laboratorios y talleres si se van a usar.
- **En la leyenda y el formulario de Disponibilidad de Grupos, el gris dice «Disponible»** aunque su significado real es no habilitado/no disponible. En Maestros el gris sí dice «No disponible». Guía: verde = habilitado, gris = no.
- **En el listado de Aulas la insignia de tipo puede mostrar «Taller» para cualquier aula tipada**, aunque el tipo real sea Laboratorio. El tipo real se ve en el formulario de edición (y las clases se rigen por el tipo real).
- **La importación de Aulas no copia el tipo de espacio** (el aula importada queda como aula normal), aunque el texto del modal menciona «si es taller».
- **La importación de tipos entre semestres no existe**; los tipos son por turno y se crean en su pantalla.
- **Los selectores de turno, especialidad, roles, menús padre, escuelas y otros catálogos cargan hasta 100 registros.** Con más, algunos no aparecerán.
- **Los errores de carga o de cambio de estado de muchas listas se silencian** (solo consola): una lista puede verse vacía por un fallo de red. Pulsa Recargar o recarga la página.
- **Paginación:** «Siguiente» se deshabilita según la cantidad de filas de la página actual, no según el total; una última página llena puede llevar a una página vacía.
- **Algunos formularios cargan para siempre si no hay semestre activo** (Especialidad, Turno-Horario, Reporte Cerebro y Reporte Asignación). Selecciona un semestre activo en la barra lateral y recarga.
- **El estado de una asignación y el de un grupo no se revalida automáticamente**: un grupo o maestro inactivo sigue existiendo en datos históricos; las listas y selectores pueden variar entre pantallas.
- **El borrado de algunos errores se muestra con un título genérico «Error al eliminar»** aunque el mensaje de fondo explique la dependencia. Lee siempre el texto completo del mensaje.

### 14.3 Asignaciones y disponibilidad

- **Los ejemplos de la ayuda de Distribución sin comas no funcionan** (ver 14.2). Tampoco hay selector de días: la distribución es un patrón de tamaño de sesiones, no una asignación de lunes a viernes.
- **La disponibilidad de maestro y de grupo se guarda por casilla.** Al guardar, las casillas verdes son `true` y las grises `false`, que elimina la fila. El guardado se hace con varias peticiones seguidas: si una falla a mitad, puede quedar parcialmente guardado. Vuelve a guardar o repasa la rejilla.
- **No hay botón para borrar toda la disponibilidad** de un maestro o de un grupo. Hay que marcar en gris todas las casillas verdes y guardar.
- **En la vista de maestros, los contadores de bloques pueden incluir registros de otros semestres** (la consulta de disponibilidad del maestro no filtra por semestre). En la vista de grupos sí se filtra por semestre.
- **Las casillas naranjas («Con clase en el horario») siguen contando como disponibles** si su bandera es `true`; el naranja es solo una superposición visual. Desmarcar una casilla ocupada no borra la clase del horario.
- **La edición de disponibilidad no muestra naranjas** ni advierte de clases existentes: puedes desmarcar una casilla ocupada sin que te avise. Revisa las vistas después de cambiar disponibilidad.
- **La línea «Última actualización» de Disponibilidad de Maestros** es la hora de renderizado de la pantalla, no una marca de sincronización con el servidor.
- **Ningún formulario de disponibilidad ofrece importar**: la importación está en la pantalla de consulta (botón «Traer de otro semestre») e importa el turno completo, no solo el maestro/grupo que estás viendo.

### 14.4 Generador, tablero y corridas

- **Generar no es aplicar.** Solo **Usar este** (intento sin problemas), **Aplicar** (corrida guardada) o **Guardar** (tablero manual) cambian el horario vigente. **Usar este** no pide confirmación; **Aplicar** sí.
- **La generación vive en memoria del servidor.** Si el servidor se reinicia o el trabajo termina y se limpia, el intento en curso se pierde; las corridas guardadas persisten. Hay un máximo de 8 trabajos vivos por defecto y se reutiliza la generación en curso del mismo alcance.
- **No hay un tiempo máximo total por trabajo de IA** en esta versión: existe el límite de intentos, el tiempo por intento y el número de trabajos vivos, pero no un corte global; con parámetros máximos un trabajo puede durar horas.
- **«Terminar y quedarme con lo mejor» no elige ni registra nada por sí solo:** deja de lanzar intentos nuevos y el intento en curso termina. Después hay que esperar y pulsar **Usar este** o guardar la corrida.
- **Un trabajo terminado no se puede seguir registrando si ya registraste otro intento**: «Usar este» desaparece para todos los intentos del trabajo después del primero.
- **Tras aplicar una corrida, la tabla de corridas no se recarga automáticamente**; pulsa **Actualizar**. La etiqueta «en el horario» puede quedar obsoleta hasta entonces.
- **Corridas guardadas desde el tablero manual** aparecen con Modo `manual`, **Pendientes 0** y **Tiempo 0.0 s**, aunque falten horas: son particularidades de la foto manual. Si el horario tenía problemas duros, la corrida queda «No aplicable».
- **Corridas antiguas o fotos manuales** pueden mostrar Modo «sin registrar» si no tienen banderas guardadas; el asesor concreto aparece debajo del nombre.
- **El validador del tablero manual no comprueba expresamente todas las reglas del generador** (por ejemplo, repetir una materia el mismo día o el patrón de distribución). Puede dejar «Problemas > 0»; revisa las estadísticas y, si guardas esa foto como corrida, puede resultar no aplicable.
- **En el tablero manual no se puede cambiar maestro ni grupo de un pin**: se mueve dentro de su maestro (vista Maestros × Semana) o de su grupo (vista Grupos × Horas). No hay alternativa de teclado ni táctil para arrastrar; se requiere ratón.
- **Cambiar de turno en el tablero borra el borrador sin preguntar**; **Actualizar** tampoco guarda. Solo **Guardar** aplica cambios; **Descartar**/**Salir** descartan con confirmación.
- **La generación IA solo lista turnos activos; el tablero manual lista turnos del semestre sin filtrar por activo.** Si un turno inactivo aparece en el tablero, es por esta diferencia.
- **La bandera de talleres solo intercambia aulas del mismo tipo/taller**, no convierte un aula normal en taller. Si la asignación no tiene aula, el generador no puede guardar ese horario.

### 14.5 Vistas y reportes

- **Las vistas y el Reporte de Horarios por Grupo no filtran la versión del horario** en el código de pantalla: si la base conservara versiones históricas devueltas por la consulta, el reporte de grupos o una vista podrían mostrar clases duplicadas o totales inflados. Cerebro y Asignación sí usan solo la versión vigente. Si ves duplicados raros, avisa a soporte.
- **«Todos los turnos» del Reporte de Horarios por Grupo no es una vista agregada:** hay que seleccionar un turno concreto. Las vistas de grupo sí permiten «Todos los turnos» para recorrer grupos.
- **El Reporte de Horarios por Grupo no avisa de cada fallo de bloques:** si no se obtienen bloques de un turno, ese turno queda sin filas de matriz pero los grupos pueden seguir apareciendo.
- **El PDF del Reporte de Horarios por Grupo agrega una página final sobrante** (se crea una página por grupo y una más al cerrar). También omite la columna «Clave» en el resumen impreso y no imprime colores; el Excel no es igual al PDF (tres hojas, sin formato visual).
- **Imprimir con Ctrl+P en Reporte Asignación puede incluir la cabecera con los botones**, porque esa tarjeta no está marcada como no imprimible. En Reporte de Horarios por Grupo y Cerebro los controles sí se ocultan. Solo Reporte de Horarios por Grupo tiene botón y encabezado propios de impresión.
- **Reporte Cerebro no sirve para detectar materias sin cubrir**: solo lista materias con clases colocadas. Sus «Horas» son las horas semanales del catálogo de la materia, no las horas colocadas; las celdas vacías no son una alerta. Los grupos sin especialidad se agrupan en «(sin especialidad)». El PDF no imprime el turno; el Excel no lleva totales.
- **Reporte Asignación no es el listado de asignaciones capturadas**: deriva del horario vigente y agrupa por maestro de la clase + materia + grupo. No muestra aula, días, horas de inicio, grado ni clave. Con 0 clases, exporta un documento vacío con total 0. No es útil para ver pendientes.
- **Si un turno no tiene clases, Reporte Cerebro puede generar un PDF solo con cabecera o un Excel sin hojas**; no prometas esos archivos como reportes útiles. En «Reporte de Horarios por Grupo» los botones están deshabilitados sin grupos.
- **El Reporte Asignación y el Reporte Cerebro no se quedan cargando solo si hay semestre activo**: sin él, su indicador de carga puede permanecer indefinidamente. Selecciona un semestre activo.

### 14.6 Varios

- **La pantalla Manual integrada es un resumen**, más corta que este documento; este archivo Markdown es la referencia completa.
- **Los cambios de tema y paleta son de este navegador.** La paleta solo se elige en la pantalla de acceso; el tema también en la barra lateral.
- **La barra lateral no tiene selector para cambiar de escuela.** Cierra sesión y vuelve a entrar para elegir otra escuela o aplicar un rol cambiado.

---

<a id="mapa"></a>
## 15. Mapa de pantallas y rutas

Las rutas son las reales de la aplicación. Puedes abrirlas directamente desde la barra de direcciones si tu sesión y tu rol lo permiten; la entrada del menú puede llamarse distinto o estar oculta según Rol-Menú.

| Pantalla | Ruta principal | Acceso habitual |
|---|---|---|
| Inicio / Dashboard | `/` o `/dashboard` | Menú Dashboard |
| Manual integrado | `/manual` | Tarjeta del Dashboard |
| Acceso | `/login` | Pública |
| Selección de escuela | `/seleccionar-escuela` | Tras iniciar sesión con varias escuelas |
| Recuperar contraseña | `/recuperar-password` | Enlace del acceso |
| Restablecer contraseña | `/restablecer-password` | Enlace del correo |
| Escuelas | `/administracion/escuelas` | Administracion → Escuelas (ADMIN) |
| Usuarios | `/administracion/usuarios` | Administracion → Usuarios (ADMIN) |
| Roles | `/administracion/roles` | Administracion → Roles (ADMIN) |
| Rol-Menú / Gestión de Permisos | `/administracion/rolmenu` | Administracion → Rol-Menu (ADMIN) |
| Menús / Gestión de Menús | `/administracion/menus` | Administracion → Menus (ADMIN) |
| Semestres | `/catalogo/semestres` | Catalogos → Semestres |
| Turnos | `/catalogo/turnos` | Catalogos → Turnos |
| Turno-Horario / Gestión de Horarios | `/catalogo/turnos/horarios` | Catalogos → Turno-Horario |
| Especialidades | `/catalogo/especialidades` | Catalogos → Especialidades |
| Maestros | `/catalogo/maestros` | Catalogos → Maestros |
| Materias | `/catalogo/materias` | Catalogos → Materias |
| Grupos | `/catalogo/grupos` | Catalogos → Grupos |
| Aulas | `/catalogo/aulas` | Catalogos → Aulas |
| Laboratorios y talleres (Tipos de espacio) | `/catalogo/tipos-espacio` | Catalogos → Lab / Taller |
| Asignaciones | `/horarios/asignacion` | Horarios → Asignacion |
| Disponibilidad de Maestros | `/horarios/disponibilidad-maestro` | Horarios → Disponib. Maestros |
| Disponibilidad de Grupos | `/horarios/disponibilidad-grupo` | Horarios → Disponib. Grupos |
| Generador automático (IA) | `/horarios/generador/ia` | Horarios → Gen. Horario IA |
| Tablero manual | `/horarios/generador/manual` | Horarios → Gen. Horario Manual |
| Vista Grupos — Horario por Grupo | `/vistas/grupo` | Vistas → Vista Grupos |
| Vista Maestros — Horario de Maestros | `/vistas/maestro` | Vistas → Vista Maestros |
| Vista Aulas — Horario de Aulas | `/vistas/aula` | Vistas → Vista Aulas |
| Reporte de Horarios por Grupo | `/reportes/horario-grupos` | Reportes → Horario por Grupo |
| Reporte Cerebro | `/reportes/cerebro` | Reportes → Reporte Cerebro |
| Reporte Asignación | `/reportes/asignacion` | Reportes → Reporte Asignación |

Las vistas de alta, edición y detalle cuelgan de la ruta principal indicada en cada sección (por ejemplo `/catalogo/maestros/new`, `/catalogo/maestros/edit/:id`). Las rutas antiguas `/horarios/view`, `/horarios/maestro`, `/horarios/aula`, `/reportes/materias-especialidad` y `/reportes/maestros-especialidad` ya no existen en el enrutador actual.

---

*Fin del Manual de usuario del administrador — SIH · Sistema Integral de Horarios.*
