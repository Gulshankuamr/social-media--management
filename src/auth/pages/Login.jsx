import { useState } from 'react'
import { Navigate } from 'react-router'
import toast from 'react-hot-toast'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../useAuth'
import { getHomeRoute } from '@/constants/roleAccess'

const slide = 'transition-all duration-[1400ms] ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none'
const fade = 'transition-opacity delay-700 duration-300 motion-reduce:delay-0'

function Panel({ title, text, action, onClick, className }) {
  return (
    <div className={`pointer-events-auto text-center text-white ${className}`}>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mx-auto my-3 max-w-xs text-sm">{text}</p>
      {action && (
        <button
          type="button"
          onClick={onClick}
          className="cursor-pointer rounded-full border-2 border-white px-8 py-2 text-xs font-bold uppercase transition hover:bg-white hover:text-black"
        >
          {action}
        </button>
      )}
    </div>
  )
}

export default function Login() {
  const { user } = useAuth()
  const [isSignup, setSignup] = useState(false)
  const [loginType, setLoginType] = useState('customer')
  const [signupMessage, setSignupMessage] = useState('')

  if (user) return <Navigate to={getHomeRoute(user.role)} replace />

  const isAdmin = !isSignup && loginType === 'admin'

  const goToSignin = () => {
    setLoginType('customer')
    setSignup(false)
  }

  const handleRegisterSuccess = (msg) => {
    const message = msg || 'Account created. Please wait for approval, then sign in.'
    setSignupMessage(message)
    toast.success(message)
    goToSignin()
  }

  return (
    <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-(--bg) shadow-2xl md:aspect-[1.64] md:min-h-[540px]">
      {/* Forms */}
      <div className={`grid p-6 md:absolute md:inset-y-0 md:w-1/2 md:items-center md:p-8 ${slide} ${isSignup ? 'md:left-0' : 'md:left-1/2'}`}>
        {['login', 'signup'].map((mode) => {
          const active = (mode === 'signup') === isSignup
          return (
            <div key={mode} inert={!active} className={`col-start-1 row-start-1 self-center ${fade} ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
              <AuthForm
                mode={mode}
                loginType={loginType}
                onLoginTypeChange={setLoginType}
                successMessage={mode === 'login' ? signupMessage : ''}
                onRegisterSuccess={handleRegisterSuccess}
              />
            </div>
          )
        })}
      </div>

      {/* Curved colour panel (desktop) */}
      <div
        className={`pointer-events-none absolute inset-0 hidden bg-linear-to-br from-(--hue) to-[color-mix(in_srgb,var(--hue),#000_45%)] md:block ${slide}`}
        style={{ clipPath: `circle(177.3% at ${isSignup ? '193.4%' : '-93.4%'} -32.8%)` }}
      >
        <div inert={isSignup} className={`absolute inset-y-0 left-0 grid w-[46%] place-items-center px-6 ${slide} ${isSignup ? '-translate-x-[150%]' : ''}`}>
          {isAdmin ? (
            <Panel
              title="Admin access"
              text="Manage customers, approvals and account status."
            />
          ) : (
            <Panel
              title="New here?"
              text="Join us today and start planning your posts. Create your account in seconds!"
              action="Sign up"
              onClick={() => { setSignupMessage(''); setSignup(true) }}
            />
          )}
        </div>
        <div inert={!isSignup} className={`absolute inset-y-0 right-0 grid w-[46%] place-items-center px-6 ${slide} ${isSignup ? '' : 'translate-x-[150%]'}`}>
          <Panel
            title="One of us?"
            text="Welcome back! Sign in to continue your journey with us."
            action="Sign in"
            onClick={goToSignin}
          />
        </div>
      </div>

      {/* Mobile switch (hidden on Admin tab since Sign up is Customer-only) */}
      {!isAdmin && (
        <button
          type="button"
          onClick={() => (isSignup ? goToSignin() : setSignup(true))}
          className="w-full cursor-pointer bg-(--hue) p-4 text-sm font-bold text-white md:hidden"
        >
          {isSignup ? 'One of us? Sign in' : 'New here? Sign up'}
        </button>
      )}
    </div>
  )
}
