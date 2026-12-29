import { describe, expect, it } from 'vitest'
import { calculateBMI, classification, fieldError, formatBMI, formatWeight, formatWeightRange, initialValues } from './bmi'

describe('BMI calculation', () => {
  it('calculates BMI and the reference range in metric units', () => {
    const result = calculateBMI('metric', { ...initialValues, height: '180', weight: '80' })!
    expect(result.bmi).toBeCloseTo(24.691)
    expect(result.category).toBe('a healthy weight')
    expect(formatWeightRange(result.lower, result.upper, 'metric')).toBe('59.9kg – 80.7kg')
  })

  it('calculates equivalent imperial measurements', () => {
    const result = calculateBMI('imperial', { ...initialValues, feet: '5', inches: '11', stones: '12', pounds: '8' })!
    expect(result.bmi).toBeCloseTo(24.55, 1)
    expect(result.category).toBe('a healthy weight')
  })

  it('accepts zero or blank remainder of an imperial measurement', () => {
    const result = calculateBMI('imperial', { ...initialValues, feet: '6', stones: '12' })
    expect(result?.bmi).toBeCloseTo(22.785, 1)
  })

  it.each([
    [18.49, 'underweight'], [18.5, 'a healthy weight'], [24.99, 'a healthy weight'],
    [25, 'overweight'], [29.99, 'overweight'], [30, 'in the obesity range'],
  ])('classifies BMI %s', (bmi, category) => {
    expect(classification(bmi)).toBe(category)
  })

  it.each(['', '0', '-2', 'abc', '1e3', 'Infinity', '1.2.3'])('rejects invalid or missing metric height %s', height => {
    expect(calculateBMI('metric', { ...initialValues, height, weight: '70' })).toBeNull()
  })

  it('rejects invalid imperial remainders and zero totals', () => {
    expect(fieldError('inches', '12')).toBeDefined()
    expect(fieldError('pounds', '14')).toBeDefined()
    expect(calculateBMI('imperial', { ...initialValues, feet: '5', inches: '12', stones: '10' })).toBeNull()
    expect(calculateBMI('imperial', { ...initialValues, feet: '0', inches: '0', stones: '10' })).toBeNull()
  })

  it('does not round the display into a different BMI classification', () => {
    expect(formatBMI(24.99)).toBe('24.99')
    expect(formatBMI(18.499)).toBe('18.49')
    expect(formatBMI(29.98)).toBe('29.98')
  })

  it('rounds pounds and carries into stones correctly', () => {
    expect(formatWeight(14 * 0.45359237, 'imperial')).toBe('1st 0lbs')
    expect(formatWeight(13.8 * 0.45359237, 'imperial')).toBe('1st 0lbs')
  })
})
