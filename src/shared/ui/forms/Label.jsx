export function Label({ htmlFor, required = false, className = '', children, ...props }) {
  return (
    <label htmlFor={htmlFor} className={`mb-1 block text-sm font-semibold text-text ${className}`} {...props}>
      {children}
      {required && <span className="ml-0.5 text-danger" aria-hidden="true">*</span>}
    </label>
  )
}
