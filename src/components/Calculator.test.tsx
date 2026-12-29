import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Calculator from './Calculator'

const change = (name: RegExp, value: string) =>
  fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } })

describe('accessible BMI calculator', () => {
  it('starts empty with a named form, selected metric radio, labels and live result', () => {
    render(<Calculator />)
    expect(screen.getByRole('form', { name: /enter your details/i })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /measurement system/i })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Metric' })).toBeChecked()
    expect(screen.getByRole('textbox', { name: /height in centimeters/i })).toHaveValue('')
    expect(screen.getByRole('textbox', { name: /weight in kilograms/i })).toHaveValue('')
    expect(screen.getByRole('status')).toHaveTextContent('Welcome!')
    expect(screen.getByRole('status')).toHaveAttribute('aria-atomic', 'true')
  })

  it('updates the result live and clears stale results when a field is removed', () => {
    render(<Calculator />)
    change(/height in centimeters/i, '180')
    change(/weight in kilograms/i, '80')
    expect(screen.getByRole('status')).toHaveTextContent('24.7')
    expect(screen.getByRole('status')).toHaveTextContent('59.9kg – 80.7kg')
    change(/weight in kilograms/i, '')
    expect(screen.getByRole('status')).toHaveTextContent('Welcome!')
    expect(screen.getByRole('status')).not.toHaveTextContent('24.7')
  })

  it('exposes an associated validation message and recovers', () => {
    render(<Calculator />)
    change(/height in centimeters/i, '-1')
    const input = screen.getByRole('textbox', { name: /height in centimeters/i })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Enter a valid non-negative number.')
    expect(screen.getByRole('alert')).toBeInTheDocument()
    change(/height in centimeters/i, '180')
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('switches units, calculates imperial measurements and preserves independent drafts', () => {
    render(<Calculator />)
    change(/height in centimeters/i, '180')
    change(/weight in kilograms/i, '80')
    fireEvent.click(screen.getByRole('radio', { name: 'Imperial' }))
    const height = screen.getByRole('group', { name: 'Height' })
    const weight = screen.getByRole('group', { name: 'Weight' })
    expect(within(height).getByRole('textbox', { name: /feet/i })).toBeInTheDocument()
    expect(within(weight).getByRole('textbox', { name: /stones/i })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Welcome!')
    change(/height in feet/i, '6')
    change(/height in inches/i, '0')
    change(/weight in stones/i, '12')
    change(/weight in pounds/i, '0')
    expect(screen.getByRole('status')).toHaveTextContent('22.8')
    expect(screen.getByRole('status')).toHaveTextContent(/st .*lbs/)
    fireEvent.click(screen.getByRole('radio', { name: 'Metric' }))
    expect(screen.getByRole('textbox', { name: /height in centimeters/i })).toHaveValue('180')
    expect(screen.getByRole('status')).toHaveTextContent('24.7')
  })
})
