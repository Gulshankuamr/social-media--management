/* Backend { errors: { email: ['...'] } } bheje to field ke neeche dikhao. true = field error mila */
export function applyServerErrors(error, setError) {
  const errors = Object.entries(error.response?.data?.errors ?? {})
  errors.forEach(([field, msg]) => setError(field, { message: [msg].flat()[0] }))
  return errors.length > 0
}
