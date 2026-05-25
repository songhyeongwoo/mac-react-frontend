import type { ReactNode } from 'react'
import { cn } from '../../../shared/utils/cn'

interface UploadChoiceCardProps {
  title: string
  description: string
  actionLabel: string
  icon: ReactNode
  onClick: () => void
  dashed?: boolean
}

export function UploadChoiceCard({ title, description, actionLabel, icon, onClick, dashed = false }: UploadChoiceCardProps) {
  return (
    <button
      className={cn(
        'hcard flex min-h-[260px] flex-1 flex-col items-center rounded-2xl border-2 bg-white p-8 text-center',
        dashed ? 'border-dashed border-border bg-surface hover:border-accent hover:bg-indigo-50/40' : 'border-border hover:border-accent',
      )}
      onClick={onClick}
      type="button"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface text-accent">
        {icon}
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <h3 className="text-base font-black text-dark">{title}</h3>
        <p className="mt-2 text-xs font-semibold leading-relaxed text-muted">{description}</p>
      </div>
      <span className="mt-5 inline-flex w-full justify-center rounded-xl border-2 border-border bg-white px-6 py-2.5 text-sm font-black text-dark transition">
        {actionLabel}
      </span>
    </button>
  )
}
