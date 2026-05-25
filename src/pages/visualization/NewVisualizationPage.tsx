import { useNavigate } from 'react-router-dom'
import { CreateFlowHeader } from '../../domains/visualization/components/CreateFlowHeader'
import { TemplateQuickStartGrid } from '../../domains/visualization/components/TemplateQuickStartGrid'
import { UploadChoiceCard } from '../../domains/visualization/components/UploadChoiceCard'
import { UploadDropzone } from '../../domains/visualization/components/UploadDropzone'
import { ROUTES } from '../../shared/constants/routes'

export function NewVisualizationPage() {
  const navigate = useNavigate()

  return (
    <main className="flex min-h-screen flex-col bg-white text-dark">
      <CreateFlowHeader activeStep={0} title="Create visualization" />
      <section className="mx-auto w-full max-w-2xl px-6 pb-10 pt-14">
        <div className="mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-black text-accent">
            One file to finished chart
          </div>
          <h1 className="text-4xl font-black leading-tight text-dark">Upload data or start typing.</h1>
          <p className="mt-3 text-sm font-semibold text-muted">
            Real parsing is intentionally left as TODO. This screen tracks upload state only.
          </p>
          <button
            className="mt-3 text-xs font-black text-accent hover:underline"
            onClick={() => navigate(ROUTES.tutorialFirstChart)}
            type="button"
          >
            First time here? Read the tutorial
          </button>
        </div>
        <div className="flex flex-col gap-5 md:flex-row">
          <UploadChoiceCard
            actionLabel="Start with blank sheet"
            description="Type data directly and continue through the data check workflow."
            icon={
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="m16 4 4 4L7 21H3v-4L16 4Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
              </svg>
            }
            onClick={() => navigate(ROUTES.dataCheck)}
            title="Start from input"
          />
          <UploadDropzone />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {['Auto type detection', 'Palette suggestions', 'Share-ready export', 'Dashboard assembly'].map((label) => (
            <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-muted" key={label}>
              {label}
            </span>
          ))}
        </div>
      </section>
      <TemplateQuickStartGrid />
    </main>
  )
}
