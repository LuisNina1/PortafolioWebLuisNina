import { Link, useParams } from 'react-router-dom'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import type { Project } from '../types/content'
import NotFoundPage from './NotFoundPage'

function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <NotFoundPage />
  return <ProjectDetail project={project} />
}

function ProjectDetail({ project }: { project: Project }) {
  useDocumentMeta({
    title: `${project.title} — ${profile.name}`,
    description: project.summary,
  })

  const links = [
    { label: 'Ver el código', href: project.repoUrl },
    { label: 'Ver la demo', href: project.demoUrl },
  ].filter((link): link is { label: string; href: string } =>
    Boolean(link.href),
  )

  return (
    <article className="mx-auto grid max-w-page gap-12 px-gutter pt-12 pb-section md:pt-16">
      <Link
        to="/#proyectos"
        className="link w-fit font-medium text-muted hover:text-ink"
      >
        Volver a proyectos
      </Link>

      <header className="grid gap-6">
        <h1 className="max-w-[20ch] text-display text-balance [overflow-wrap:anywhere]">
          {project.title}
        </h1>
        <p className="max-w-prose text-lead text-pretty text-muted">
          {project.summary}
        </p>
      </header>

      <div className="overflow-hidden rounded-control border border-line bg-surface">
        <img
          src={project.image}
          alt=""
          width={1200}
          height={750}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
        <div className="grid content-start gap-8">
          <dl className="grid content-start gap-6">
            <div className="grid gap-1">
              <dt className="text-sm text-muted">Rol</dt>
              <dd className="font-medium">{project.role}</dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-sm text-muted">Año</dt>
              <dd className="font-medium">{project.year}</dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-sm text-muted">Stack</dt>
              <dd className="font-medium">{project.stack.join(', ')}</dd>
            </div>
          </dl>
          {links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-2">
              {links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button rounded-control border border-ink/25 px-5 py-3 font-semibold hover:border-ink"
                >
                  {label}
                  <span className="sr-only">
                    {' '}
                    (se abre en una pestaña nueva)
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="grid max-w-prose content-start gap-10">
          <div className="grid gap-5 text-lead">
            {project.description.map((paragraph) => (
              <p key={paragraph} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
          {project.highlights.length > 0 && (
            <section aria-labelledby="highlights-title" className="grid gap-4">
              <h2 id="highlights-title" className="text-2xl font-bold">
                Logros y decisiones
              </h2>
              <ul className="grid list-disc gap-2 pl-5 marker:text-accent">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="text-pretty">
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectPage
