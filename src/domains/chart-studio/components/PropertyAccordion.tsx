import { useState, type ReactNode } from 'react'

interface PropertyAccordionProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

export function PropertyAccordion({ title, children, defaultOpen = false }: PropertyAccordionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <section className="border-b border-slate-100">
      <button
        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-black text-dark transition hover:bg-surface"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {title}
        <span className="text-muted">{open ? '^' : 'v'}</span>
      </button>
      {open && <div className="space-y-3 px-4 pb-4">{children}</div>}
    </section>
  )
}
