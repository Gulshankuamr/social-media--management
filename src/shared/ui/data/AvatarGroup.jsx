import { Avatar } from './Avatar'

export function AvatarGroup({ items = [], max = 4, size = 'md', className = '' }) {
  const visible = items.slice(0, max)
  const extra = Math.max(0, items.length - max)
  const sizeClass = size === 'sm' ? 'size-8 text-xs' : size === 'lg' ? 'size-12 text-base' : 'size-10 text-sm'

  return (
    <div className={`flex items-center -space-x-2.5 ${className}`}>
      {visible.map((item, idx) => (
        <Avatar
          key={item.id ?? item.name ?? idx}
          name={typeof item === 'string' ? item : item.name}
          src={typeof item === 'string' ? undefined : item.src}
          size={size}
          className="ring-2 ring-background"
        />
      ))}
      {extra > 0 && (
        <span className={`grid shrink-0 place-items-center rounded-full bg-neutral-soft font-bold text-text ring-2 ring-background ${sizeClass}`}>
          +{extra}
        </span>
      )}
    </div>
  )
}
