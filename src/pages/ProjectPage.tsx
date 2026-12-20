import { useParams } from 'react-router-dom'

// Esqueleto: la búsqueda del proyecto y la 404 se añaden en el paso 14.
function ProjectPage() {
  const { slug } = useParams()
  return <h1>Proyecto: {slug}</h1>
}

export default ProjectPage
