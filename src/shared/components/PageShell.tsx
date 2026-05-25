import type { ReactNode } from 'react'
import { Header } from './Header'

interface PageShellProps {
  children: ReactNode
  withHeader?: boolean
  surface?: 'white' | 'surface'
}

export function PageShell({ children, withHeader = true, surface = 'white' }: PageShellProps) {
  return (
    <div className={surface === 'surface' ? 'min-h-screen bg-surface text-dark' : 'min-h-screen bg-white text-dark'}>
      {withHeader && <Header />}
      {children}
    </div>
  )
}
