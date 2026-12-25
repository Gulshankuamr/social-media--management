import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { AlertPopup, Button } from '@/shared/ui'
import { applyServerErrors } from '@/utils/serverErrors'
import { getApiErrorMessage } from '@/services/axiosInstance'
import { getHomeRoute } from '@/constants/roleAccess'
import { useAuth } from '../useAuth'

const emailSchema = z.email('Enter a valid email')
const passwordSchema = z.string().min(6, 'Minimum 6 characters')

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

const signupSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your name'),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((vals) => vals.password === vals.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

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

export default function AuthForm({ mode, onRegisterSuccess, successMessage }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const { login, register: signup } = useAuth()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(isSignup ? signupSchema : loginSchema),
  })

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
        const loggedInUser = await login({ email: data.email, password: data.password })
        navigate(getHomeRoute(loggedInUser.role), { replace: true })
      }
    } catch (error) {
      if (!applyServerErrors(error, setError)) {
        setFormError(getApiErrorMessage(error, isSignup ? 'Could not create account' : 'Invalid email or password'))
      }
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="mx-auto w-full max-w-xs space-y-3 text-center">
      <h1 className="mb-4 text-3xl font-bold">{isSignup ? 'Sign up' : 'Sign in'}</h1>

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

      <Button type="submit" variant="info" loading={isSubmitting} className="min-w-36 uppercase">
        {isSignup ? 'Sign up' : 'Login'}
      </Button>
    </form>
  )
}
