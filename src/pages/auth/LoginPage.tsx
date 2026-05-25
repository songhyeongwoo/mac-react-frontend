import { LoginBrandPanel } from '../../domains/auth/components/LoginBrandPanel'
import { LoginFormPanel } from '../../domains/auth/components/LoginFormPanel'

export function LoginPage() {
  return (
    <main className="flex min-h-screen bg-white text-dark">
      <LoginBrandPanel />
      <LoginFormPanel />
    </main>
  )
}
