import { Link } from 'react-router-dom'
import { CreateFlowHeader } from '../../domains/visualization/components/CreateFlowHeader'
import { ROUTES } from '../../shared/constants/routes'

const tutorialSteps = [
  ['Create a visualization', 'Choose blank input or file upload from the new visualization route.'],
  ['Check the dataset', 'Review headers, empty values, and detected data types before selecting a chart.'],
  ['Choose a chart', 'Open the chart gallery and preview a chart family with sample data.'],
  ['Edit in Chart Studio', 'Tune title, style, labels, legend, and advanced chart-specific settings.'],
  ['Add to dashboard', 'Place finished charts onto the dashboard board for presentation.'],
]

export function TutorialFirstChartPage() {
  return (
    <main className="flex min-h-screen flex-col bg-surface text-dark">
      <CreateFlowHeader
        action={
          <Link
            className="inline-flex rounded-xl bg-accent px-3 py-2 text-xs font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
            to={ROUTES.newVisualization}
          >
            Create
          </Link>
        }
        activeStep={0}
        backTo={ROUTES.newVisualization}
        title="First chart tutorial"
      />
      <article className="flex-1 overflow-y-auto bg-white">
        <div className="mx-auto max-w-4xl px-6 py-12 md:px-10">
          <p className="mb-3 text-xs font-black uppercase text-accent">Tutorial</p>
          <h1 className="text-4xl font-black text-dark">Create your first chart</h1>
          <p className="mt-4 max-w-3xl text-lg font-semibold leading-relaxed text-slate-600">
            The prototype described the full route from upload to chart editing. These placeholders preserve that information architecture for future screenshots and product copy.
          </p>
          <div className="mt-12 space-y-10">
            {tutorialSteps.map(([title, description], index) => (
              <section className="space-y-4" key={title}>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <h2 className="text-2xl font-black text-dark">{title}</h2>
                </div>
                <p className="text-[15px] font-semibold leading-relaxed text-slate-600">{description}</p>
                <div className="flex h-40 items-center justify-center rounded-2xl border border-border bg-surface text-sm font-black text-muted">
                  Screenshot placeholder
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </main>
  )
}
