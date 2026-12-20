import { experience } from '../../data/experience'
import { formatYearMonth } from '../../lib/formatDate'

function Experience() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-title"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-page gap-12 px-gutter py-section md:grid-cols-[1fr_2fr] md:gap-16">
        <h2 id="experiencia-title" className="text-heading">
          Experiencia
        </h2>
        <ol className="grid gap-12 border-l border-line">
          {experience.map((item) => (
            <li
              key={`${item.company}-${item.start}`}
              className="relative grid gap-2 pl-8 before:absolute before:top-2 before:-left-[5px] before:size-[9px] before:rounded-full before:bg-accent"
            >
              <p className="text-sm text-muted">
                <time dateTime={item.start}>{formatYearMonth(item.start)}</time>
                {' – '}
                {item.end === null ? (
                  formatYearMonth(null)
                ) : (
                  <time dateTime={item.end}>{formatYearMonth(item.end)}</time>
                )}
              </p>
              <h3 className="text-xl font-bold tracking-tight">{item.role}</h3>
              <p className="font-medium">{item.company}</p>
              <p className="max-w-prose text-pretty text-muted">
                {item.description}
              </p>
              <p className="text-sm text-muted">{item.tech.join(' · ')}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
