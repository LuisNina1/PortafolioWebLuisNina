import { Link } from 'react-router-dom'
import type { Project } from '../types/content'

interface ProjectCardProps {
  project: Project
  /** La tarjeta principal ocupa todo el ancho y pone la imagen al lado. */
  large?: boolean
}

function ProjectCard({ project, large = false }: ProjectCardProps) {
  return (
    <article
      className={`card group relative grid gap-5 ${large ? 'md:grid-cols-[3fr_2fr] md:items-center md:gap-10' : ''}`}
    >
      <div className="overflow-hidden rounded-control border border-line bg-surface">
        <img
          src={project.image}
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          className="card-image aspect-[16/10] w-full object-cover"
        />
      </div>
      <div className="grid content-start gap-3">
        <p className="text-sm text-muted">
          {project.year} · {project.stack.join(', ')}
        </p>
        <h3
          className={`font-bold tracking-tight text-balance ${large ? 'text-heading' : 'text-2xl'}`}
        >
          <Link
            to={`/proyectos/${project.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {project.title}
          </Link>
        </h3>
        <p className="max-w-prose text-pretty text-muted">{project.summary}</p>
        <p className="card-more font-semibold text-accent" aria-hidden="true">
          Ver caso de estudio
        </p>
      </div>
    </article>
  )
}

export default ProjectCard
