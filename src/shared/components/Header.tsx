import { Link, NavLink } from 'react-router-dom'
import { ROUTES } from '../constants/routes'
import { cn } from '../utils/cn'

const navItems = [
  { label: 'Chart gallery', to: ROUTES.dashboard },
  { label: 'Templates', to: ROUTES.dashboard },
  { label: 'Academy', to: ROUTES.academyInfo },
]

export function Header() {
  return (
    <header className="glass-header sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link className="text-2xl font-black text-dark" to={ROUTES.landing}>
          MAC
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-bold text-muted md:flex">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) => cn('transition hover:text-dark', isActive && 'text-dark')}
              key={item.label}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link className="hidden text-sm font-bold text-muted transition hover:text-dark sm:block" to={ROUTES.login}>
            Log in
          </Link>
          <Link
            className="rounded-full bg-dark px-5 py-2.5 text-sm font-black text-white transition hover:bg-accent"
            to={ROUTES.login}
          >
            Start free
          </Link>
        </div>
      </div>
    </header>
  )
}
