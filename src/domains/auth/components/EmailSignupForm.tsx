import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { ROUTES } from '../../../shared/constants/routes'

export function EmailSignupForm() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        navigate(ROUTES.dashboard)
      }}
    >
      <input className="inp" placeholder="Name" type="text" />
      <input className="inp" placeholder="Email address" type="email" />
      <div className="relative">
        <input className="inp pr-16" placeholder="Password" type={showPassword ? 'text' : 'password'} />
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black text-muted transition hover:text-dark"
          onClick={() => setShowPassword((value) => !value)}
          type="button"
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>
      <Button className="w-full py-3.5" type="submit">
        Create account
      </Button>
    </form>
  )
}
