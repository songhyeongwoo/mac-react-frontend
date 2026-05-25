import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../utils/cn'

type ButtonVariant = 'primary' | 'dark' | 'secondary' | 'ghost'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-indigo-700 shadow-md shadow-accent/20',
  dark: 'bg-dark text-white hover:bg-slate-800',
  secondary: 'border border-border bg-white text-dark hover:bg-surface',
  ghost: 'text-muted hover:bg-surface hover:text-dark',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

export function Button({ className, variant = 'primary', children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-black transition',
        variantClasses[variant],
        className,
      )}
      type={props.type ?? 'button'}
      {...props}
    >
      {children}
    </button>
  )
}
