export type Unit = 'metric' | 'imperial'
export type MetricValues = { height: string; weight: string }
export type ImperialValues = { feet: string; inches: string; stones: string; pounds: string }
export type Values = MetricValues & ImperialValues
export type Field = keyof Values
export type Classification = 'underweight' | 'a healthy weight' | 'overweight' | 'in the obesity range'

export const initialValues: Values = {
  height: '', weight: '', feet: '', inches: '', stones: '', pounds: '',
}

const CM_PER_INCH = 2.54
const KG_PER_POUND = 0.45359237

export function fieldError(field: Field, value: string): string | undefined {
  if (value === '') return undefined
  const number = Number(value)
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) || !Number.isFinite(number)) {
    return 'Enter a valid non-negative number.'
  }
  if ((field === 'height' || field === 'weight') && number <= 0) {
    return 'Enter a number greater than zero.'
  }
  if (field === 'inches' && number >= 12) return 'Enter fewer than 12 inches.'
  if (field === 'pounds' && number >= 14) return 'Enter fewer than 14 pounds.'
  if (number > 9999) return 'Enter a number below 10,000.'
  return undefined
}

export function classification(bmi: number): Classification {
  if (bmi < 18.5) return 'underweight'
  if (bmi < 25) return 'a healthy weight'
  if (bmi < 30) return 'overweight'
  return 'in the obesity range'
}

export function calculateBMI(unit: Unit, values: Values) {
  const fields: Field[] = unit === 'metric' ? ['height', 'weight'] : ['feet', 'inches', 'stones', 'pounds']
  if (fields.some(field => fieldError(field, values[field]))) return null

  const height = unit === 'metric'
    ? Number(values.height) / 100
    : (Number(values.feet) * 12 + Number(values.inches)) * CM_PER_INCH / 100
  const weight = unit === 'metric'
    ? Number(values.weight)
    : (Number(values.stones) * 14 + Number(values.pounds)) * KG_PER_POUND

  if (height <= 0 || weight <= 0) return null
  const bmi = weight / height ** 2
  const lower = 18.5 * height ** 2
  const upper = 24.9 * height ** 2
  if (![bmi, lower, upper].every(Number.isFinite) || bmi <= 0) return null

  return { bmi, category: classification(bmi), lower, upper }
}

export function formatBMI(value: number) {
  // Keep the display compact even for extreme numeric input.
  if (value >= 10000) return value.toExponential(1)
  const rounded = value.toFixed(1)
  // Avoid displaying the next category when the unrounded BMI is below its boundary.
  if (classification(Number(rounded)) !== classification(value)) {
    return Number((Math.floor(value * 100) / 100).toFixed(2)).toFixed(2)
  }
  return rounded
}

export function formatWeight(kg: number, unit: Unit) {
  if (unit === 'metric') return `${kg.toFixed(1)}kg`
  const pounds = Math.round(kg / KG_PER_POUND)
  return `${Math.floor(pounds / 14)}st ${pounds % 14}lbs`
}

export function formatWeightRange(lower: number, upper: number, unit: Unit) {
  return `${formatWeight(lower, unit)} – ${formatWeight(upper, unit)}`
}
