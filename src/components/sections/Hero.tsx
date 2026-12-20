import { profile } from '../../data/profile'

function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="hero-reveal mx-auto grid max-w-page gap-6 px-gutter pt-16 pb-section md:pt-24"
    >
      <h1
        id="hero-title"
        className="max-w-[16ch] text-display text-balance [overflow-wrap:anywhere]"
      >
        {profile.name}
      </h1>
      <div className="grid max-w-prose gap-3">
        <p className="text-heading font-medium text-muted">{profile.role}</p>
        <p className="text-lead text-pretty">{profile.tagline}</p>
      </div>
      <div className="flex flex-wrap gap-3 pt-4">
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
          Escríbeme
        </a>
      </div>
    </section>
  )
}

export default Hero
