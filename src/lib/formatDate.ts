// Abreviaturas fijas para no depender de la versión de ICU del navegador,
// que cambia el formato (p. ej. "mar" frente a "mar.").
const MONTHS = [
  'ene.',
  'feb.',
  'mar.',
  'abr.',
  'may.',
  'jun.',
  'jul.',
  'ago.',
  'sept.',
  'oct.',
  'nov.',
  'dic.',
]

/** "2024-03" → "mar. 2024". `null` → "Actualidad". */
export function formatYearMonth(value: string | null): string {
  if (value === null) return 'Actualidad'
  const [year, month] = value.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}
