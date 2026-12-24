import { useId } from 'react'
import { FiSearch } from 'react-icons/fi'
export function Input({ label, error, as: Tag = 'input', ...props }) {
  const id = useId()
  return (<div><label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label><Tag id={id} aria-invalid={!!error} className="field focus:outline-2 focus:outline-mint aria-invalid:!border-rose-500" {...props} />{error && <p className="mt-1 text-xs text-rose-500">{error}</p>}</div>)
}
export const SearchInput = ({ value, onChange, placeholder = 'Search...' }) => (
  <label className="field flex max-w-sm items-center gap-2 !rounded-full"><FiSearch /><input className="w-full bg-transparent outline-none" aria-label={placeholder} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} /></label>
)
/* Filter tabs ya role selector */
export const Chips = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-1 rounded-3xl border border-line bg-glass p-1">
    {options.map((o) => <button type="button" key={o} aria-pressed={o === value} onClick={() => onChange(o)} className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold capitalize ${o === value ? 'bg-linear-to-br from-mint2 to-mint text-forest' : 'text-soft hover:text-ink'}`}>{o}</button>)}
  </div>
)
