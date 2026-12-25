import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ManualUsuario from '../ManualUsuario'
import { seccionesParaRol, tituloManual, versionParaRol } from '../../manual/manuales'

/**
 * PRUEBAS DEL MANUAL DE USUARIO.
 *
 * El ADMIN ve el manual completo que viene del Markdown
 * (`manual-usuario-administrador.md`). Cualquier otro rol (coordinador, director, maestro o solo
 * lectura) sigue viendo la guía breve de coordinador definida en `manuales.ts`, sin secciones de
 * administración.
 */

// Los roles cambian de una prueba a otra, así que viven en un estado que se puede reescribir.
const estado = vi.hoisted(() => ({ roles: ['COORDINADOR'] as string[] }))

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ roles: estado.roles, rolesEscuelaActiva: estado.roles }),
}))

const montar = () =>
  render(
    <MemoryRouter>
      <ManualUsuario />
    </MemoryRouter>,
  )

describe('Manual de usuario', () => {
  beforeEach(() => {
    estado.roles = ['COORDINADOR']
  })

  it('el administrador ve el manual completo en Markdown, con las secciones de administracion', () => {
    estado.roles = ['ADMIN']
    const { container } = montar()

    expect(screen.getByRole('heading', { level: 1, name: tituloManual('administrador') })).toBeInTheDocument()
    expect(tituloManual('administrador')).toBe('Manual de usuario del administrador')
    expect(screen.getByText(/Guía completa del SIH/)).toBeInTheDocument()

    const manual = container.querySelector('article.manual-md')
    expect(manual).not.toBeNull()

    // El título del Markdown se representa en la cabecera de la página: no debe duplicarse dentro
    // del artículo.
    expect(manual!.querySelector('h1')).toBeNull()
    expect(within(manual as HTMLElement).getByRole('heading', { level: 2, name: '4. Administración del sistema' })).toBeInTheDocument()
    expect(within(manual as HTMLElement).getByRole('heading', { level: 3, name: /4\.4 Gestión de Permisos/ })).toBeInTheDocument()
    expect(within(manual as HTMLElement).getByRole('heading', { level: 2, name: '15. Mapa de pantallas y rutas' })).toBeInTheDocument()
  })

  it('el manual del administrador renderiza tablas con scroll horizontal y un índice que apunta a anclas reales', () => {
    estado.roles = ['ADMIN']
    const { container } = montar()
    const manual = container.querySelector('article.manual-md') as HTMLElement

    expect(manual.querySelector('.manual-table-wrap table')).not.toBeNull()
    expect(manual.querySelectorAll('table').length).toBeGreaterThan(10)

    const enlaces = Array.from(manual.querySelectorAll('a[href^="#"]'))
    expect(enlaces.length).toBe(15)

    const ids = new Set(Array.from(manual.querySelectorAll('[id]')).map((el) => el.id))
    for (const enlace of enlaces) {
      const destino = enlace.getAttribute('href')!.slice(1)
      expect(ids.has(destino), `el índice apunta a #${destino}, que no existe en el manual`).toBe(true)
    }
  })

  it('el coordinador ve la guia breve del coordinador y NO el manual del administrador', () => {
    estado.roles = ['COORDINADOR']
    const { container } = montar()

    expect(screen.getByRole('heading', { level: 1, name: tituloManual('coordinador') })).toBeInTheDocument()
    expect(screen.getByText(/secciones · Sistema Integral de Horarios/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Catálogos/ })).toBeInTheDocument()
    expect(container.querySelector('article.manual-md')).toBeNull()
    expect(screen.queryByRole('heading', { level: 2, name: /Administración del sistema/ })).not.toBeInTheDocument()
  })

  it('cualquier otro rol (director, maestro, solo lectura) tambien ve la guia del coordinador', () => {
    for (const rol of ['DIRECTOR', 'MAESTRO', 'VIEWER']) {
      expect(versionParaRol([rol])).toBe('coordinador')
    }
    expect(versionParaRol(['ADMIN', 'COORDINADOR'])).toBe('administrador')

    estado.roles = ['MAESTRO']
    const { container } = montar()
    expect(screen.getByRole('heading', { level: 1, name: tituloManual('coordinador') })).toBeInTheDocument()
    expect(container.querySelector('article.manual-md')).toBeNull()
    expect(screen.queryByRole('heading', { level: 2, name: /Usuarios y roles/ })).not.toBeInTheDocument()
  })

  it('la guia breve del coordinador conserva su indice y sus secciones', () => {
    estado.roles = ['COORDINADOR']
    const { container } = montar()
    const secciones = seccionesParaRol(['COORDINADOR'])

    expect(secciones.some((s) => s.soloAdmin)).toBe(false)
    expect(container.querySelectorAll('section')).toHaveLength(secciones.length)
    expect(container.querySelectorAll('nav a[href^="#"]')).toHaveLength(secciones.length)
  })
})
