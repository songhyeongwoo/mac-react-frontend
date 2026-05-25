import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center rounded-2xl border border-border bg-white p-9 text-center shadow-sm">
      <div className="mb-5 flex h-20 w-20 items-end justify-center gap-1.5 rounded-2xl bg-surface pb-3">
        <span className="h-8 w-3 rounded-sm bg-blue-200" />
        <span className="h-14 w-3 rounded-sm bg-accent" />
        <span className="h-10 w-3 rounded-sm bg-primary" />
      </div>
      <h3 className="text-lg font-black text-dark">{title}</h3>
      <p className="mt-2 text-sm font-semibold leading-relaxed text-muted">{description}</p>
      {action && <div className="mt-7 w-full">{action}</div>}
    </div>
  )
}
