import { skillGroups } from '../../data/skills'

function Skills() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-page gap-12 px-gutter py-section">
        <h2 id="stack-title" className="text-heading">
          Stack
        </h2>
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.category} className="grid content-start gap-3">
              <dt className="font-semibold">{group.category}</dt>
              <dd>
                <ul className="grid gap-1.5 text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Skills
