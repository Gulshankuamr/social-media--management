import { Input } from './Input'

export function Textarea({ rows = 4, className = '', ...props }) {
  return <Input as="textarea" rows={rows} className={`resize-y ${className}`} {...props} />
}
