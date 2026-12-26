import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { AlertPopup, Button } from '@/shared/ui'
import { handleFormError } from '@/utils/serverErrors'
import { getHomeRoute } from '@/constants/roleAccess'
import { useAuth } from '../useAuth'

const emailSchema = z.email('Enter a valid email')
const requiredText = (label) => z.string().trim().min(1, `${label} is required`)

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
})

const signupSchema = z
  .object({
    name: requiredText('Name'),
    email: emailSchema,
    password: z.string().min(1, 'Password is required'),
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((vals) => vals.password === vals.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

const LOGIN_TABS = [
  { id: 'customer', label: 'Customer' },
  { id: 'admin', label: 'Admin' },
]

function Field({ icon: Icon, label, error, type, ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div>
      <div className={`flex h-12 items-center gap-3 rounded-full border bg-mint/15 px-4 focus-within:outline-2 focus-within:outline-focus-ring ${error ? 'border-danger' : 'border-transparent'}`}>
        <Icon className="shrink-0 text-soft" aria-hidden="true" />
        <input
          type={isPassword && show ? 'text' : type}
          aria-label={label}
          aria-invalid={!!error}
          placeholder={label}
          className="w-full min-w-0 bg-transparent text-sm text-ink outline-none"
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="shrink-0 cursor-pointer text-soft transition hover:text-ink"
          >
            {show ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 pl-4 text-left text-xs text-danger">{error}</p>}
    </div>
  )
}

export default function AuthForm({
  mode,
  loginType = 'customer',
  onLoginTypeChange,
  onRegisterSuccess,
  successMessage,
}) {
  const isSignup = mode === 'signup'
  const isAdmin = !isSignup && loginType === 'admin'
  const navigate = useNavigate()
  const { login, register: signup } = useAuth()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isSignup ? signupSchema : loginSchema),
  })

  /* Clear stale error message when switching Customer | Admin tab (keep typed values). */
  useEffect(() => {
    setFormError('')
    clearErrors()
  }, [loginType, clearErrors])

  const submit = async (data) => {
    setFormError('')
    try {
      if (isSignup) {
        const res = await signup({
          name: data.name,
          email: data.email,
          password: data.password,
        })
        reset()
        onRegisterSuccess?.(res.message)
      } else {
        /* Both tabs call POST /auth/login with only { email, password }. */
        const loggedInUser = await login({ email: data.email, password: data.password })
        navigate(getHomeRoute(loggedInUser.role), { replace: true })
      }
    } catch (error) {
      handleFormError(error, setError, setFormError, isSignup ? 'Could not create account' : 'Could not sign in')
    }
  }

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const next = LOGIN_TABS[(idx + 1) % LOGIN_TABS.length].id
      onLoginTypeChange?.(next)
    }
  }

  const heading = isSignup ? 'Sign up' : isAdmin ? 'Admin sign in' : 'Customer sign in'
  const subtitle = isSignup
    ? null
    : isAdmin
      ? 'Only for platform administrators'
      : 'Sign in to manage your social posts'
  const buttonLabel = isSignup ? 'Sign up' : isAdmin ? 'Login as Admin' : 'Login'

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="mx-auto w-full max-w-xs space-y-3 text-center">
      {!isSignup && (
        <div
          role="tablist"
          aria-label="Sign in type"
          className="mx-auto mb-5 grid w-full max-w-[260px] grid-cols-2 rounded-full border border-border bg-surface p-1"
        >
          {LOGIN_TABS.map((tab, idx) => {
            const active = loginType === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => onLoginTypeChange?.(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-focus-ring ${active ? 'text-primary-fg' : 'text-soft hover:text-ink'}`}
              >
                {active && (
                  <motion.span
                    layoutId="login-role-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-linear-to-br from-mint2 to-mint shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold">{heading}</h1>
        {subtitle && <p className="mt-1.5 text-xs text-soft">{subtitle}</p>}
      </div>

      {!isSignup && successMessage && (
        <AlertPopup variant="success" message={successMessage} className="!rounded-2xl !p-3 text-left text-xs" />
      )}
      {formError && (
        <AlertPopup variant="error" message={formError} className="!rounded-2xl !p-3 text-left text-xs" />
      )}

      {isSignup && (
        <Field icon={FiUser} label="Full name" autoComplete="name" error={errors.name?.message} {...register('name')} />
      )}
      <Field icon={FiMail} label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Field icon={FiLock} label="Password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} error={errors.password?.message} {...register('password')} />
      {isSignup && (
        <Field icon={FiLock} label="Confirm password" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
      )}

      <Button type="submit" variant="info" loading={isSubmitting} className="min-w-40 uppercase">
        {buttonLabel}
      </Button>
    </form>
  )
}
