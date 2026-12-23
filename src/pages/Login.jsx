import { useContext, useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const inputClass = 'mt-2 h-11 w-full border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none transition-colors focus:border-[#77796f]'

function Login() {
  const { user, login } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  const intendedLocation = location.state?.from
  const destination = intendedLocation
    ? `${intendedLocation.pathname || '/'}${intendedLocation.search || ''}${intendedLocation.hash || ''}`
    : '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [redirectPath, setRedirectPath] = useState('')

  useEffect(() => {
    if (!redirectPath) return undefined
    const timer = window.setTimeout(() => navigate(redirectPath, { replace: true }), 700)
    return () => window.clearTimeout(timer)
  }, [navigate, redirectPath])

  if (user && !redirectPath) return <Navigate to={destination} replace />

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setStatusMessage('')

    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Enter a valid email address.')
      return
    }
    if (!password) {
      setErrorMessage('Enter your password.')
      return
    }

    try {
      await login({ email, password, rememberMe })
      setStatusMessage('Login successful. Redirecting…')
      setRedirectPath(destination)
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-6xl items-center justify-center px-6 py-12">
      <section className="w-full max-w-md border border-[#e8e8e3] bg-white p-6 sm:p-9">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Welcome back</p>
        <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">Log in to VERA</h1>
        <p className="mt-3 text-sm leading-6 text-[#62635c]">Access your account and keep your essentials close.</p>

        <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-[#171714]">
            Email address
            <input
              className={inputClass}
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <div>
            <label className="text-sm font-medium text-[#171714]" htmlFor="login-password">Password</label>
            <span className="relative mt-2 block">
              <input
                id="login-password"
                className={`${inputClass} mt-0 pr-20`}
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                className="absolute inset-y-0 right-3 text-xs font-medium text-[#62635c] underline underline-offset-2"
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((shown) => !shown)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-[#62635c]">
              <input
                className="accent-[#1d211b]"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              Remember me
            </label>
            <button
              className="text-[#62635c] underline underline-offset-4 hover:text-[#171714]"
              type="button"
              onClick={() => setStatusMessage('Password reset requires an email service and is unavailable in this frontend demo.')}
            >
              Forgot password?
            </button>
          </div>

          {errorMessage && <p className="m-0 text-sm text-rose-700" role="alert">{errorMessage}</p>}
          {statusMessage && <p className="m-0 text-sm text-[#52604a]" role="status">{statusMessage}</p>}

          <button
            className="h-11 w-full bg-[#1d211b] px-5 text-sm font-medium text-white transition-colors hover:bg-[#363b32]"
            type="submit"
          >
            Log in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#62635c]">
          New to VERA?{' '}
          <Link className="font-medium text-[#171714] underline underline-offset-4" to="/signup" state={location.state}>
            Create an account
          </Link>
        </p>
        <p className="mb-0 mt-6 border-t border-[#e8e8e3] pt-4 text-xs leading-5 text-[#77796f]">
          Frontend demo only. Use a test password, not a password you use elsewhere. Production authentication requires a secure backend.
        </p>
      </section>
    </main>
  )
}

export default Login
