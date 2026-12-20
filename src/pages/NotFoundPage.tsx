import { Link } from 'react-router-dom'

// El texto definitivo se revisa en el paso 15.
function NotFoundPage() {
  return (
    <section className="mx-auto grid max-w-page content-start gap-6 px-gutter py-section">
      <h1 className="text-display text-balance">Página no encontrada</h1>
      <Link
        to="/"
        className="button w-fit rounded-control bg-accent px-6 py-3.5 font-semibold text-accent-ink"
      >
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFoundPage
