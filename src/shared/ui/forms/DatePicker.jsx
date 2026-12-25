import { Input } from './Input'

export function DatePicker({ type = 'date', ...props }) {
  return <Input type={type} {...props} />
}
