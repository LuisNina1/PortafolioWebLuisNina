import { fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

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
