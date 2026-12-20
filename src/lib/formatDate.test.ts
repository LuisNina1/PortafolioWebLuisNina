import { describe, expect, it } from 'vitest'
import { formatYearMonth } from './formatDate'

describe('formatYearMonth', () => {
  it('muestra el mes abreviado en español y el año', () => {
    expect(formatYearMonth('2024-03')).toBe('mar. 2024')
    expect(formatYearMonth('2020-09')).toBe('sept. 2020')
    expect(formatYearMonth('2021-12')).toBe('dic. 2021')
  })

  it('muestra "Actualidad" cuando no hay fecha de fin', () => {
    expect(formatYearMonth(null)).toBe('Actualidad')
  })
})
