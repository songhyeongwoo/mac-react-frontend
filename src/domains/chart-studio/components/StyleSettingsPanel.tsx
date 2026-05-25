interface StyleSettingsPanelProps {
  color: string
  onColorChange: (color: string) => void
}

export function StyleSettingsPanel({ color, onColorChange }: StyleSettingsPanelProps) {
  return (
    <>
      <label className="flex items-center justify-between text-[11px] font-bold text-dark">
        Main color
        <input
          className="h-8 w-8 rounded border border-border bg-white p-0"
          onChange={(event) => onColorChange(event.target.value)}
          type="color"
          value={color}
        />
      </label>
      <label className="block text-[11px] font-bold text-dark">
        Bar gap
        <input className="mt-2 w-full accent-accent" defaultValue={20} max={100} min={0} type="range" />
      </label>
      <label className="block text-[11px] font-bold text-dark">
        Opacity
        <input className="mt-2 w-full accent-accent" defaultValue={92} max={100} min={10} type="range" />
      </label>
    </>
  )
}
