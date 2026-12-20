import { profile } from '../../data/profile'

function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-page gap-8 px-gutter pt-16 pb-section md:pt-24"
    >
      <p className="text-lead font-medium text-muted">{profile.role}</p>
      <h1 id="hero-title" className="max-w-[16ch] text-display text-balance">
        {profile.name}
      </h1>
      <p className="max-w-prose text-lead text-pretty">{profile.tagline}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <a
          href="#proyectos"
          className="button rounded-control bg-accent px-6 py-3.5 font-semibold text-accent-ink"
        >
          Ver proyectos
        </a>
        <a
          href="#contacto"
          className="button rounded-control border border-ink/25 px-6 py-3.5 font-semibold hover:border-ink"
        >
          Contactar
        </a>
      </div>
    </section>
  )
}

export default Hero
