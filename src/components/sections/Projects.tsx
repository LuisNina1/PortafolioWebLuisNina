import { projects } from '../../data/projects'
import ProjectCard from '../ProjectCard'

const featuredProjects = projects.filter((project) => project.featured)

function Projects() {
  const [first, ...rest] = featuredProjects

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-page gap-12 px-gutter py-section">
        <h2 id="proyectos-title" className="text-heading">
          Proyectos destacados
        </h2>
        {first && <ProjectCard project={first} large />}
        {rest.length > 0 && (
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
