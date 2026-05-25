import { ChartGallery } from '../../gallery/components/ChartGallery'

export function GalleryTab() {
  return (
    <div className="h-full overflow-y-auto pb-16">
      <header className="sticky top-0 z-10 border-b border-border bg-white px-8 py-7 shadow-sm">
        <h1 className="text-2xl font-black text-dark">Chart gallery</h1>
        <p className="mt-2 text-sm font-semibold text-muted">
          Pick a chart pattern. The real chart-edit handoff will later load dataset and chart config from the API.
        </p>
      </header>
      <div className="p-8">
        <ChartGallery />
      </div>
    </div>
  )
}
