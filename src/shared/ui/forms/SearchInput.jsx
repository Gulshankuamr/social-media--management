import { FiSearch, FiX } from 'react-icons/fi'

const SIZE = {
  sm: '!min-h-9 !py-1.5 !text-xs',
  md: '',
  lg: '!min-h-12 !py-3 !text-base',
}

export function SearchInput({
  value = '',
  onChange,
  placeholder = 'Search...',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <label className={`field flex max-w-sm items-center gap-2 !rounded-full focus-within:outline-2 focus-within:outline-focus-ring ${disabled ? 'opacity-50' : ''} ${SIZE[size] || ''} ${className}`}>
      <FiSearch className="size-4 shrink-0 text-muted" aria-hidden="true" />
      <input
        type="search"
        disabled={disabled}
        className="w-full min-w-0 bg-transparent text-text outline-none placeholder:text-muted disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        {...props}
      />
      {value && !disabled && (
        <button
          type="button"
          onClick={() => onChange?.('')}
          aria-label="Clear search"
          className="shrink-0 cursor-pointer text-muted transition hover:text-text"
        >
          <FiX className="size-4" />
        </button>
      )}
    </label>
  )
}
