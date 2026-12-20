import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

// Enlaces a las secciones de la home. El scroll a la sección
// desde cualquier ruta se completa en el paso 13.
const sections = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'contacto', label: 'Contacto' },
]

function Header() {
  return (
    <header>
      <nav aria-label="Principal">
        <Link to="/">{profile.name}</Link>
        <ul>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link to={`/#${id}`}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
