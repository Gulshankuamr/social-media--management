import { Label } from './Label'

export function FormField({ id, label, hint, error, required = false, className = '', children }) {
  return (
    <div className={className}>
      {label && <Label htmlFor={id} required={required}>{label}</Label>}
      {children}
      {error ? (
        <p role="alert" className="mt-1 text-xs font-medium text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  )
}
