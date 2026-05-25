interface TitleSettingsPanelProps {
  title: string
  onTitleChange: (title: string) => void
}

export function TitleSettingsPanel({ title, onTitleChange }: TitleSettingsPanelProps) {
  return (
    <>
      <input className="prop-inp" onChange={(event) => onTitleChange(event.target.value)} placeholder="Chart title" value={title} />
      <div className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-surface p-1">
        {['Left', 'Center', 'Right'].map((label) => (
          <button className="rounded-md bg-white px-2 py-1 text-[11px] font-black text-muted" key={label} type="button">
            {label}
          </button>
        ))}
      </div>
    </>
  )
}
