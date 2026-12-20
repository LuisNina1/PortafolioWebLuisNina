import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

function NotFoundPage() {
  useDocumentMeta({
    title: `Página no encontrada — ${profile.name}`,
    description: 'No hay ninguna página en esta dirección.',
  })

  return (
    <section className="mx-auto grid max-w-page content-start gap-6 px-gutter py-section">
      <h1 className="text-display text-balance">Página no encontrada</h1>
      <p className="max-w-prose text-lead text-pretty text-muted">
        No hay ninguna página en esta dirección. Revisa el enlace o vuelve al
        inicio para ver los proyectos.
      </p>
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
