import { useState } from 'react'
import { FiCheck, FiCopy } from 'react-icons/fi'

export function CopyableText({ text = '', display, className = '' }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <span className={`inline-flex max-w-full items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5 text-sm ${className}`}>
      <code className="truncate font-mono text-xs text-text">{display ?? text}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy text'}
        title={copied ? 'Copied!' : 'Copy'}
        className="shrink-0 cursor-pointer text-muted transition hover:text-text focus-visible:outline-2 focus-visible:outline-focus-ring"
      >
        {copied ? <FiCheck className="size-3.5 text-success-fg" /> : <FiCopy className="size-3.5" />}
      </button>
    </span>
  )
}
