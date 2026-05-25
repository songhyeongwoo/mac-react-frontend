const legend = [
  { label: 'Number', className: 'border-blue-200 bg-blue-50 text-blue-700' },
  { label: 'Date', className: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
  { label: 'Text', className: 'border-slate-200 bg-slate-50 text-slate-700' },
  { label: 'Empty', className: 'border-red-200 bg-red-50 text-red-600' },
]

export function DataTypeLegend() {
  return (
    <div className="flex flex-wrap gap-2">
      {legend.map((item) => (
        <span className={`rounded-full border px-2.5 py-1 text-[11px] font-black ${item.className}`} key={item.label}>
          {item.label}
        </span>
      ))}
    </div>
  )
}
