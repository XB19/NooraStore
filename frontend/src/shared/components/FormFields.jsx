import { useId } from 'react'

function Field({ id, label, error, full, children }) {
  return (
    <div className={full ? 'field field-full' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

export function TextField({ label, error, full, ...props }) {
  const id = useId()
  return (
    <Field id={id} label={label} error={error} full={full}>
      <input id={id} type="text" aria-invalid={Boolean(error)} {...props} />
    </Field>
  )
}

export function TextAreaField({ label, error, full, ...props }) {
  const id = useId()
  return (
    <Field id={id} label={label} error={error} full={full}>
      <textarea id={id} aria-invalid={Boolean(error)} {...props} />
    </Field>
  )
}

/** options : [{ value, label }] */
export function SelectField({ label, error, full, options, ...props }) {
  const id = useId()
  return (
    <Field id={id} label={label} error={error} full={full}>
      <select id={id} aria-invalid={Boolean(error)} {...props}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </Field>
  )
}
