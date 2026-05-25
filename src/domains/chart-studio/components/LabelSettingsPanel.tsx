export function LabelSettingsPanel() {
  return (
    <>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Label size
        <input className="prop-inp w-16 text-center" defaultValue={12} min={8} type="number" />
      </label>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Decimals
        <input className="prop-inp w-16 text-center" defaultValue={0} min={0} type="number" />
      </label>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Bold labels
        <input className="accent-accent" type="checkbox" />
      </label>
    </>
  )
}
