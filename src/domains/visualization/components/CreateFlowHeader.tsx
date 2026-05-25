import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../shared/constants/routes'
import { CreateFlowProgress } from './CreateFlowProgress'

interface CreateFlowHeaderProps {
  title: string
  activeStep: number
  action?: ReactNode
  backTo?: string
}

export function CreateFlowHeader({ title, activeStep, action, backTo = ROUTES.dashboard }: CreateFlowHeaderProps) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-6">
      <div className="flex items-center gap-4">
        <button className="text-sm font-bold text-muted transition hover:text-dark" onClick={() => navigate(backTo)} type="button">
          Back
        </button>
        <span className="text-sm font-black text-dark">{title}</span>
      </div>
      <CreateFlowProgress activeStep={activeStep} />
      <div className="flex min-w-20 justify-end">{action}</div>
    </header>
  )
}
