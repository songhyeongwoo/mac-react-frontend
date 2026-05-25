export function LegendSettingsPanel() {
  return (
    <>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Show legend
        <input className="accent-accent" defaultChecked type="checkbox" />
      </label>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Legend size
        <input className="prop-inp w-16 text-center" defaultValue={12} min={8} type="number" />
      </label>
    </>
  )
}
