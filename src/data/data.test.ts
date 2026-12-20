import { describe, expect, it } from 'vitest'
import { experience } from './experience'
import { projects } from './projects'

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/

describe('projects', () => {
  it('tiene slugs únicos', () => {
    const slugs = projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('tiene slugs en kebab-case', () => {
    for (const { slug } of projects) {
      expect(slug).toMatch(KEBAB_CASE)
    }
  })

  it('tiene al menos un proyecto destacado', () => {
    expect(projects.some((p) => p.featured)).toBe(true)
  })
})

describe('experience', () => {
  it('usa fechas YYYY-MM válidas', () => {
    for (const { start, end } of experience) {
      expect(start).toMatch(YEAR_MONTH)
      if (end !== null) expect(end).toMatch(YEAR_MONTH)
    }
  })
})
