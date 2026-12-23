import { useContext, useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const inputClass = 'mt-2 h-11 w-full border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none transition-colors focus:border-[#77796f]'

function Signup() {
  const { user, signup } = useContext(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  const intendedLocation = location.state?.from
  const destination = intendedLocation
    ? `${intendedLocation.pathname || '/'}${intendedLocation.search || ''}${intendedLocation.hash || ''}`
    : '/'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)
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

    if (!name.trim()) {
      setErrorMessage('Enter your full name.')
      return
    }
    if (!emailPattern.test(email.trim())) {
      setErrorMessage('Enter a valid email address.')
      return
    }
    if (password.length < 8) {
      setErrorMessage('Your password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setErrorMessage('The passwords do not match.')
      return
    }

    try {
      await signup({ name, email, password })
      setStatusMessage('Your account has been created. Redirecting…')
      setRedirectPath(destination)
    } catch (error) {
      setErrorMessage(error.message)
    }
  }

  return (
    <main className="mx-auto flex min-h-[65vh] max-w-6xl items-center justify-center px-6 py-12">
      <section className="w-full max-w-md border border-[#e8e8e3] bg-white p-6 sm:p-9">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Join VERA</p>
        <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">Create your account</h1>
        <p className="mt-3 text-sm leading-6 text-[#62635c]">A little more of what feels like you, all in one place.</p>

        <form className="mt-7 space-y-4" noValidate onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-[#171714]">
            Full name
            <input
              className={inputClass}
              type="text"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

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
            <div className="flex items-center justify-between gap-3">
              <label className="text-sm font-medium text-[#171714]" htmlFor="signup-password">Password</label>
              <button
                className="text-xs font-medium text-[#62635c] underline underline-offset-2"
                type="button"
                aria-label={showPasswords ? 'Hide passwords' : 'Show passwords'}
                aria-pressed={showPasswords}
                onClick={() => setShowPasswords((shown) => !shown)}
              >
                {showPasswords ? 'Hide' : 'Show'}
              </button>
            </div>
            <input
              id="signup-password"
              className={inputClass}
              type={showPasswords ? 'text' : 'password'}
              name="password"
              autoComplete="new-password"
              minLength={8}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <label className="block text-sm font-medium text-[#171714]">
            Confirm password
            <input
              className={inputClass}
              type={showPasswords ? 'text' : 'password'}
              name="confirmPassword"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </label>

          {errorMessage && <p className="m-0 text-sm text-rose-700" role="alert">{errorMessage}</p>}
          {statusMessage && <p className="m-0 text-sm text-[#52604a]" role="status">{statusMessage}</p>}

          <button
            className="h-11 w-full bg-[#1d211b] px-5 text-sm font-medium text-white transition-colors hover:bg-[#363b32]"
            type="submit"
          >
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#62635c]">
          Already have an account?{' '}
          <Link className="font-medium text-[#171714] underline underline-offset-4" to="/login" state={location.state}>
            Log in
          </Link>
        </p>
        <p className="mb-0 mt-6 border-t border-[#e8e8e3] pt-4 text-xs leading-5 text-[#77796f]">
          Frontend demo only. Use a test password, not a password you use elsewhere. Production authentication requires a secure backend.
        </p>
      </section>
    </main>
  )
}

export default Signup
