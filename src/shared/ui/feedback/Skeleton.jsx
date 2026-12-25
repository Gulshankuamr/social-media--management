export function Skeleton({ className = 'h-4 w-full', rounded = 'rounded-xl' }) {
  return <div aria-hidden="true" className={`animate-pulse bg-neutral-soft ${rounded} ${className}`} />
}
