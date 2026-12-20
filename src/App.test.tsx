import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { profile } from './data/profile'
import { projects } from './data/projects'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  // jsdom no implementa el scroll.
  Element.prototype.scrollIntoView = vi.fn()
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
})

describe('home', () => {
  it('muestra las seis secciones en orden', () => {
    const { container } = renderAt('/')
    const ids = [...container.querySelectorAll('main section[id]')].map(
      (section) => section.id,
    )
    expect(ids).toEqual([
      'inicio',
      'sobre-mi',
      'proyectos',
      'stack',
      'experiencia',
      'contacto',
    ])
  })
})

describe('página de proyecto', () => {
  it('con un slug válido muestra el título del proyecto', () => {
    const project = projects[0]
    renderAt(`/proyectos/${project.slug}`)
    expect(
      screen.getByRole('heading', { level: 1, name: project.title }),
    ).toBeInTheDocument()
  })

  it('con un slug inválido muestra la 404', () => {
    renderAt('/proyectos/slug-inexistente')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Página no encontrada' }),
    ).toBeInTheDocument()
  })
})

describe('proyectos destacados', () => {
  it('la home muestra solo los proyectos con featured: true', () => {
    renderAt('/')
    for (const project of projects) {
      const card = screen.queryByRole('link', { name: project.title })
      if (project.featured) expect(card).toBeInTheDocument()
      else expect(card).not.toBeInTheDocument()
    }
  })

  it('al pulsar una tarjeta abre la página del proyecto', () => {
    const project = projects.find((item) => item.featured)!
    renderAt('/')
    fireEvent.click(screen.getByRole('link', { name: project.title }))
    expect(
      screen.getByRole('heading', { level: 1, name: project.title }),
    ).toBeInTheDocument()
  })
})

describe('ruta no definida', () => {
  it('muestra la 404', () => {
    renderAt('/abc')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Página no encontrada' }),
    ).toBeInTheDocument()
  })
})

describe('título por ruta', () => {
  it('sigue el patrón de cada página', () => {
    const project = projects[0]
    const cases: [string, string][] = [
      ['/', `${profile.name} — ${profile.role}`],
      [`/proyectos/${project.slug}`, `${project.title} — ${profile.name}`],
      ['/abc', `Página no encontrada — ${profile.name}`],
    ]
    for (const [path, title] of cases) {
      const { unmount } = renderAt(path)
      expect(document.title).toBe(title)
      unmount()
    }
  })

  it('el proyecto inexistente usa el título de la 404', () => {
    renderAt('/proyectos/slug-inexistente')
    expect(document.title).toBe(`Página no encontrada — ${profile.name}`)
  })
})

describe('navegación por anclas', () => {
  it('desde una página de proyecto vuelve a la home y baja a la sección', () => {
    renderAt('/proyectos/gestor-de-inventario')
    const nav = screen.getByRole('navigation', { name: 'Principal' })
    fireEvent.click(within(nav).getByRole('link', { name: 'Experiencia' }))

    const section = document.getElementById('experiencia')
    expect(section).not.toBeNull()
    expect(section!.scrollIntoView).toHaveBeenCalled()
  })
})
