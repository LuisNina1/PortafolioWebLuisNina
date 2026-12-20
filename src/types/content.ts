export interface SocialLinks {
  email: string // sin "mailto:", se añade en el componente
  github: string // URL completa
  linkedin: string // URL completa
}

export interface Profile {
  name: string
  role: string // p. ej. "Desarrollador Full Stack"
  tagline: string // una frase para el Hero
  bio: string[] // párrafos de "Sobre mí"
  avatar: string // ruta en /public, p. ej. "/images/avatar.jpg"
  location: string
  links: SocialLinks
  cvUrl: string // ruta en /public, p. ej. "/cv.pdf"
}

export interface Project {
  slug: string // kebab-case, único, usado en /proyectos/:slug
  title: string
  summary: string // una frase para la tarjeta
  description: string[] // párrafos del caso de estudio
  role: string // qué hizo el usuario en el proyecto
  year: number
  stack: string[]
  highlights: string[] // logros o decisiones técnicas
  image: string // ruta en /public/images/projects/
  repoUrl?: string
  demoUrl?: string
  featured: boolean // true → aparece en la home
}

export interface SkillGroup {
  category: 'Frontend' | 'Backend' | 'Bases de datos' | 'DevOps y herramientas'
  items: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  start: string // "YYYY-MM"
  end: string | null // null → "Actualidad"
  description: string
  tech: string[]
}
