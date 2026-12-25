const SIZE = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
}

export function Avatar({ name = '?', src, size = 'md', className = '' }) {
  const initials = (name || '?')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`shrink-0 rounded-full border border-border object-cover ${SIZE[size] || SIZE.md} ${className}`}
      />
    )
  }

  return (
    <span
      title={name}
      aria-label={name}
      className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br from-mint2 to-mint font-bold text-primary-fg ${SIZE[size] || SIZE.md} ${className}`}
    >
      {initials || '?'}
    </span>
  )
}
