import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

// Enlaces a las secciones de la home. Llevan a `/` con el hash de la sección,
// así funcionan desde cualquier ruta; ScrollToHash baja hasta la sección.
const sections = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'contacto', label: 'Contacto' },
]

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-2 px-gutter py-4"
      >
        <Link to="/#inicio" className="text-lg font-bold tracking-tight">
          {profile.name}
        </Link>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-base font-medium text-muted">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link to={`/#${id}`} className="link hover:text-ink">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
