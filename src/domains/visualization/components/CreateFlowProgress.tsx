import { cn } from '../../../shared/utils/cn'

const steps = ['Create', 'Check data', 'Choose chart', 'Edit']

interface CreateFlowProgressProps {
  activeStep: number
}

export function CreateFlowProgress({ activeStep }: CreateFlowProgressProps) {
  return (
    <div className="hidden items-center justify-center gap-2 md:flex">
      {steps.map((step, index) => (
        <div className="flex items-center gap-2" key={step}>
          <div className={cn('flex items-center gap-1.5 text-xs font-black', index <= activeStep ? 'text-dark' : 'text-slate-400')}>
            <span
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-full border text-[10px]',
                index < activeStep && 'border-emerald-500 bg-emerald-500 text-white',
                index === activeStep && 'border-accent bg-accent text-white shadow-md shadow-accent/20',
                index > activeStep && 'border-slate-300 bg-surface text-slate-400',
              )}
            >
              {index + 1}
            </span>
            {step}
          </div>
          {index < steps.length - 1 && <span className={cn('h-px w-8', index < activeStep ? 'bg-emerald-200' : 'bg-border')} />}
        </div>
      ))}
    </div>
  )
}
