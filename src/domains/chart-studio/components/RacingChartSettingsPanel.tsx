export function RacingChartSettingsPanel() {
  return (
    <>
      <label className="block text-[11px] font-bold text-dark">
        Playback speed
        <input className="mt-2 w-full accent-accent" defaultValue={900} max={2500} min={200} type="range" />
      </label>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Show timeline
        <input className="accent-accent" defaultChecked type="checkbox" />
      </label>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Loop playback
        <input className="accent-accent" type="checkbox" />
      </label>
    </>
  )
}
