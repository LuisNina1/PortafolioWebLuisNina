import { profile } from '../../data/profile'

const { email, github, linkedin } = profile.links

const externalLinks = [
  { label: 'GitHub', href: github },
  { label: 'LinkedIn', href: linkedin },
]

function Contact() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-page gap-10 px-gutter py-section">
        <h2 id="contacto-title" className="text-heading">
          Contacto
        </h2>
        <a
          href={`mailto:${email}`}
          className="link w-fit max-w-full text-[clamp(1.5rem,1rem+3vw,4rem)] leading-tight font-bold tracking-tight break-all text-accent underline decoration-2 underline-offset-[0.18em]"
        >
          {email}
        </a>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 text-lg font-semibold">
          {externalLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {label}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvUrl}
              download
              className="button rounded-control border border-ink/25 px-6 py-3 hover:border-ink"
            >
              Descargar CV (PDF)
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Contact
