import { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { Input } from './Input'

export function PasswordInput({ disabled = false, ...props }) {
  const [show, setShow] = useState(false)
  return (
    <Input
      type={show ? 'text' : 'password'}
      disabled={disabled}
      rightElement={
        <button
          type="button"
          disabled={disabled}
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="shrink-0 cursor-pointer text-muted transition hover:text-text focus-visible:outline-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed"
        >
          {show ? <FiEyeOff className="size-4" /> : <FiEye className="size-4" />}
        </button>
      }
      {...props}
    />
  )
}
