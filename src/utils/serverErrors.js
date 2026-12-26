/* Single helper for backend error & validation responses.
 * Always prefer the exact message returned by the backend.
 * Use fallback only for network errors (no response) or when no message is sent.
 */
export function getServerMessage(error, fallback = 'Something went wrong') {
  if (!error?.response) {
    return 'Unable to reach server. Please check your connection.'
  }
  const data = error.response.data
  if (typeof data === 'string' && data.trim()) return data.trim()
  if (typeof data?.message === 'string' && data.message.trim()) return data.message.trim()
  if (Array.isArray(data?.message) && data.message.length) return String(data.message[0])
  if (typeof data?.error === 'string' && data.error.trim()) return data.error.trim()
  return fallback
}

/* Maps backend field-wise errors ({ errors: { field: ['...'] } } or { data: { errors: ... } })
 * directly under form fields. Returns true if at least one field error was applied.
 */
export function applyServerErrors(error, setError) {
  if (typeof setError !== 'function') return false
  const raw = error?.response?.data?.errors ?? error?.response?.data?.data?.errors ?? {}
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false

  const entries = Object.entries(raw)
  entries.forEach(([field, msg]) => {
    const first = Array.isArray(msg) ? msg[0] : msg
    if (first) setError(field, { message: String(first) })
  })
  return entries.length > 0
}

/* Prevents duplicate error display:
 * - If backend returned field errors -> show them under fields only.
 * - Otherwise -> pass exact backend message to setFormError (form-level alert).
 */
export function handleFormError(error, setError, setFormError, fallback) {
  if (applyServerErrors(error, setError)) {
    setFormError?.('')
    return true
  }
  setFormError?.(getServerMessage(error, fallback))
  return false
}
