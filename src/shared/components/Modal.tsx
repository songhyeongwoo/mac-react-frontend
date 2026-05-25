import type { ReactNode } from 'react'
import { cn } from '../utils/cn'

interface ModalProps {
  open: boolean
  title?: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  onClose: () => void
  className?: string
}

export function Modal({ open, title, description, children, footer, onClose, className }: ModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close modal"
        className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
        onClick={onClose}
        type="button"
      />
      <section
        aria-modal="true"
        className={cn('relative max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl', className)}
        role="dialog"
      >
        {(title || description) && (
          <header className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
            <div>
              {title && <h2 className="text-lg font-black text-dark">{title}</h2>}
              {description && <p className="mt-1 text-sm font-semibold text-muted">{description}</p>}
            </div>
            <button
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted transition hover:bg-border hover:text-dark"
              onClick={onClose}
              type="button"
            >
              x
            </button>
          </header>
        )}
        <div className="overflow-y-auto">{children}</div>
        {footer && <footer className="border-t border-border px-6 py-4">{footer}</footer>}
      </section>
    </div>
  )
}
