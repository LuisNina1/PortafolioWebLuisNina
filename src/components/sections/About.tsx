import { profile } from '../../data/profile'

function About() {
  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-title"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-page gap-10 px-gutter py-section md:grid-cols-[1fr_2fr] md:gap-16">
        <div className="grid content-start gap-6">
          <h2 id="sobre-mi-title" className="text-heading">
            Sobre mí
          </h2>
          <img
            src={profile.avatar}
            alt={`Foto de ${profile.name}`}
            width={400}
            height={400}
            loading="lazy"
            className="aspect-square w-40 rounded-control object-cover md:w-56"
          />
        </div>
        <div className="grid max-w-prose content-start gap-5 text-lead">
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="text-pretty">
              {paragraph}
            </p>
          ))}
          <p className="text-base text-muted">{profile.location}</p>
        </div>
      </div>
    </section>
  )
}

export default About
