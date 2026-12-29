import { useState } from 'react'
import { calculateBMI, fieldError, formatBMI, formatWeightRange, initialValues } from '../bmi'
import type { Field, Unit } from '../bmi'

const labels: Record<Field, { label: string; unit: string; spoken: string }> = {
  height: { label: 'Height', unit: 'cm', spoken: 'Height in centimeters' },
  weight: { label: 'Weight', unit: 'kg', spoken: 'Weight in kilograms' },
  feet: { label: 'Feet', unit: 'ft', spoken: 'Height in feet' },
  inches: { label: 'Inches', unit: 'in', spoken: 'Height in inches' },
  stones: { label: 'Stones', unit: 'st', spoken: 'Weight in stones' },
  pounds: { label: 'Pounds', unit: 'lbs', spoken: 'Weight in pounds' },
}

type MeasurementProps = {
  field: Field
  value: string
  onChange: (field: Field, value: string) => void
  hiddenLabel?: boolean
}

function Measurement({ field, value, onChange, hiddenLabel }: MeasurementProps) {
  const { label, unit, spoken } = labels[field]
  const error = fieldError(field, value)

  return (
    <div className="measurement">
      <label className="measurement-control" htmlFor={field}>
        <span className={hiddenLabel ? 'sr-only' : 'measurement-label'}>{hiddenLabel ? spoken : label}</span>
        <span className="input-shell">
          <input
            id={field}
            aria-label={spoken}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            maxLength={12}
            placeholder="0"
            value={value}
            onChange={event => onChange(field, event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${field}-error` : undefined}
          />
          <span className="input-unit" aria-hidden="true">{unit}</span>
        </span>
      </label>
      {error && <p className="field-error" id={`${field}-error`} role="alert">{error}</p>}
    </div>
  )
}

export default function Calculator() {
  const [unit, setUnit] = useState<Unit>('metric')
  const [values, setValues] = useState(initialValues)
  const result = calculateBMI(unit, values)

  function update(field: Field, value: string) {
    setValues(previous => ({ ...previous, [field]: value }))
  }

  return (
    <form className="calculator" aria-labelledby="calculator-title" onSubmit={event => event.preventDefault()} noValidate>
      <h2 id="calculator-title">Enter your details below</h2>
      <fieldset className="unit-picker">
        <legend className="sr-only">Measurement system</legend>
        {(['metric', 'imperial'] as const).map(option => (
          <label className="unit-option" key={option}>
            <input type="radio" name="unit" value={option} checked={unit === option} onChange={() => setUnit(option)} />
            <span>{option === 'metric' ? 'Metric' : 'Imperial'}</span>
          </label>
        ))}
      </fieldset>

      <div className={`measurements measurements--${unit}`}>
        {unit === 'metric' ? (
          <>
            <Measurement field="height" value={values.height} onChange={update} />
            <Measurement field="weight" value={values.weight} onChange={update} />
          </>
        ) : (
          <>
            <fieldset className="measurement-group">
              <legend>Height</legend>
              <div className="measurement-pair">
                <Measurement field="feet" value={values.feet} onChange={update} hiddenLabel />
                <Measurement field="inches" value={values.inches} onChange={update} hiddenLabel />
              </div>
            </fieldset>
            <fieldset className="measurement-group">
              <legend>Weight</legend>
              <div className="measurement-pair">
                <Measurement field="stones" value={values.stones} onChange={update} hiddenLabel />
                <Measurement field="pounds" value={values.pounds} onChange={update} hiddenLabel />
              </div>
            </fieldset>
          </>
        )}
      </div>

      <div className={`result${result ? ' result--calculated' : ''}`} role="status" aria-live="polite" aria-atomic="true">
        {result ? (
          <>
            <div className="result-score">
              <p>Your BMI is...</p>
              <p className="bmi-value">{formatBMI(result.bmi)}</p>
            </div>
            <p className="result-description">
              Your BMI suggests you’re {result.category}. BMI reference range: <strong>{formatWeightRange(result.lower, result.upper, unit)}</strong>.
            </p>
          </>
        ) : (
          <>
            <h3>Welcome!</h3>
            <p>Enter your height and weight and you’ll see your BMI result here</p>
          </>
        )}
      </div>
    </form>
  )
}
