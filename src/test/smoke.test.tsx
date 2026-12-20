import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

describe('entorno de tests', () => {
  it('renderiza un componente en jsdom', () => {
    render(<p>Hola</p>)
    expect(screen.getByText('Hola')).toBeInTheDocument()
  })
})
