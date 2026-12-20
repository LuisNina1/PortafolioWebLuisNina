import { Link } from 'react-router-dom'

// Esqueleto: el texto definitivo se revisa en el paso 15.
function NotFoundPage() {
  return (
    <>
      <h1>Página no encontrada</h1>
      <Link to="/">Volver al inicio</Link>
    </>
  )
}

export default NotFoundPage
