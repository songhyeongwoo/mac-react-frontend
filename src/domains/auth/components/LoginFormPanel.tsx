import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'
import { EmailSignupForm } from './EmailSignupForm'
import { SocialLoginButtons } from './SocialLoginButtons'

export function LoginFormPanel() {
  const navigate = useNavigate()

  return (
    <section className="relative flex flex-1 items-center justify-center bg-white px-8">
      <button
        className="absolute left-6 top-6 text-sm font-bold text-muted transition hover:text-dark"
        onClick={() => navigate(ROUTES.landing)}
        type="button"
      >
        Back
      </button>
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link className="mb-1 block text-2xl font-black text-dark" to={ROUTES.landing}>
            MAC
          </Link>
          <h2 className="text-xl font-black text-dark">Start building</h2>
          <p className="mt-1.5 text-sm font-semibold text-muted">
            Create an account and begin visualizing your data.
          </p>
        </div>
        <SocialLoginButtons />
        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs font-black text-slate-400">or use email</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <EmailSignupForm />
        <p className="mt-5 text-center text-sm font-semibold text-muted">
          Already have an account?
          <button
            className="ml-1 font-black text-accent hover:underline"
            onClick={() => navigate(ROUTES.dashboard)}
            type="button"
          >
            Log in
          </button>
        </p>
      </div>
    </section>
  )
}
