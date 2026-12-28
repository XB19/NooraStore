import { useState } from 'react'

/** État d'un formulaire, avec les erreurs par champ renvoyées par l'API. */
export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function setValue(name, value) {
    setValues((v) => ({ ...v, [name]: value }))
  }

  function handleChange(e) {
    const { name, type, checked, value } = e.target
    setValue(name, type === 'checkbox' ? checked : value)
  }

  /** Props communes d'un champ : <TextField {...form.field('email')} /> */
  function field(name) {
    return { name, value: values[name], onChange: handleChange, error: errors[name] }
  }

  /** `onError` reçoit l'erreur après affichage des erreurs par champ. */
  function handleSubmit(submit, onError) {
    return async (e) => {
      e.preventDefault()
      if (submitting) return
      setErrors({})
      setSubmitting(true)
      try {
        await submit(values)
      } catch (error) {
        setErrors(error.fieldErrors ?? {})
        onError?.(error)
      } finally {
        setSubmitting(false)
      }
    }
  }

  return { values, setValues, field, handleChange, handleSubmit, submitting }
}
