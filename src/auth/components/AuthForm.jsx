import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { FaGoogle, FaFacebookF, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6'
import { Button } from '@/shared/ui'
import { applyServerErrors } from '@/utils/serverErrors'
import { useAuth } from '../useAuth'

const email = z.email('Enter a valid email')
const password = z.string().min(6, 'Minimum 6 characters')
const loginSchema = z.object({ email, password })
const signupSchema = z.object({ name: z.string().min(3, 'Enter your name'), email, password })
const SOCIAL = [['Google', FaGoogle], ['Facebook', FaFacebookF], ['X', FaXTwitter], ['LinkedIn', FaLinkedinIn]]

function Field({ icon: Icon, label, error, type, ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div>
      <div className={`flex h-12 items-center gap-3 rounded-full border bg-mint/15 px-4 focus-within:outline-2 focus-within:outline-mint ${error ? 'border-rose-500' : 'border-transparent'}`}>
        <Icon className="shrink-0 text-soft" />
        <input type={isPassword && show ? 'text' : type} aria-label={label} aria-invalid={!!error} placeholder={label} className="w-full min-w-0 bg-transparent text-sm text-ink outline-none" {...props} />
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
      {error && <p className="mt-1 pl-4 text-left text-xs text-rose-500">{error}</p>}
    </div>
  )
}

export default function AuthForm({ mode }) {
  const isSignup = mode === 'signup'
  const { login, register: signup } = useAuth()
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(isSignup ? signupSchema : loginSchema),
  })

  const submit = async (data) => {
    try {
      await (isSignup ? signup(data) : login(data))
    } catch (error) {
      if (!applyServerErrors(error, setError)) toast.error(error.response?.data?.message ?? 'Something went wrong')
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="mx-auto w-full max-w-xs space-y-3 text-center">
      <h1 className="mb-5 text-3xl font-bold">{isSignup ? 'Sign up' : 'Sign in'}</h1>
      {isSignup && <Field icon={FiUser} label="Username" autoComplete="name" error={errors.name?.message} {...register('name')} />}
      <Field icon={FiMail} label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Field icon={FiLock} label="Password" type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} error={errors.password?.message} {...register('password')} />
      <Button type="submit" variant="info" disabled={isSubmitting} className="min-w-36 uppercase">{isSignup ? 'Sign up' : 'Login'}</Button>
      <p className="pt-2 text-sm text-soft">Or {isSignup ? 'sign up' : 'sign in'} with social platforms</p>
      <div className="flex justify-center gap-3">
        {SOCIAL.map(([name, Icon]) => (
          <button key={name} type="button" aria-label={name} onClick={() => toast(`${name} login is not connected yet`)} className="grid size-10 cursor-pointer place-items-center rounded-xl border border-line text-(--hue) transition hover:-translate-y-1 hover:bg-mint/20 dark:text-mint">
            <Icon />
          </button>
        ))}
      </div>
    </form>
  )
}