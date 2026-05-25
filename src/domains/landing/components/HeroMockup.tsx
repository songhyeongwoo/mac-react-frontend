export function HeroMockup() {
  const bars = [
    { label: 'Q1', height: '38%', className: 'bg-blue-200' },
    { label: 'Q2', height: '66%', className: 'bg-accent' },
    { label: 'Q3', height: '50%', className: 'bg-indigo-200' },
    { label: 'Q4', height: '88%', className: 'bg-primary' },
  ]

  return (
    <div className="pointer-events-none absolute inset-x-4 bottom-8 mx-auto max-w-4xl opacity-95 lg:inset-y-24 lg:left-auto lg:right-10 lg:w-[46%]">
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-2xl shadow-slate-200/70">
        <div className="flex h-10 items-center gap-2 border-b border-border bg-surface px-4">
          <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
          <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
          <span className="mx-auto text-xs font-black text-slate-400">Q4_Revenue_Report.csv</span>
        </div>
        <div className="relative bg-white p-8">
          <div className="mb-5 flex gap-5 border-b border-border pb-3 text-sm font-black">
            <span className="border-b-2 border-accent pb-3 text-accent">Visualization</span>
            <span className="text-slate-400">Style editor</span>
          </div>
          <div className="relative flex h-56 items-end justify-around px-2 pb-6">
            <div className="absolute inset-x-4 top-8 flex h-40 flex-col justify-between">
              <span className="border-t border-dashed border-slate-100" />
              <span className="border-t border-dashed border-slate-100" />
              <span className="border-t border-dashed border-slate-100" />
              <span className="border-t border-slate-200" />
            </div>
            {bars.map((bar) => (
              <div className="z-10 flex h-full flex-col justify-end gap-3" key={bar.label}>
                <span className={`w-12 rounded-t-lg ${bar.className}`} style={{ height: bar.height }} />
                <span className="text-center text-xs font-black text-slate-400">{bar.label}</span>
              </div>
            ))}
          </div>
          <div className="absolute left-4 top-20 rounded-xl border border-border bg-white p-3 shadow-xl">
            <div className="mb-2 h-10 w-10 rounded-full border-4 border-l-slate-100 border-r-accent border-t-primary" />
            <p className="text-[10px] font-black text-slate-600">Share</p>
          </div>
          <div className="absolute bottom-20 right-4 rounded-xl border border-border bg-white p-3 shadow-xl">
            <svg className="h-5 w-14 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 56 20">
              <path d="M0,16 L14,10 L30,13 L56,2" />
            </svg>
            <p className="mt-1.5 text-[10px] font-black text-slate-600">Growth</p>
          </div>
        </div>
      </div>
    </div>
  )
}
