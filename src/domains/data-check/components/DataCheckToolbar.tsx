interface DataCheckToolbarProps {
  firstRowHeader: boolean
  search: string
  rowCount: number
  columnCount: number
  onFirstRowHeaderChange: (value: boolean) => void
  onSearchChange: (value: string) => void
  onAddRow: () => void
  onAddColumn: () => void
  onTranspose: () => void
  onUndo: () => void
}

export function DataCheckToolbar({
  firstRowHeader,
  search,
  rowCount,
  columnCount,
  onFirstRowHeaderChange,
  onSearchChange,
  onAddRow,
  onAddColumn,
  onTranspose,
  onUndo,
}: DataCheckToolbarProps) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border bg-white px-5 py-3">
      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-black text-dark">
        <input
          checked={firstRowHeader}
          className="accent-accent"
          onChange={(event) => onFirstRowHeaderChange(event.target.checked)}
          type="checkbox"
        />
        Use first row as header
      </label>
      <input
        className="prop-inp w-48 py-2"
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search data"
        type="search"
        value={search}
      />
      <button className="dw-mini-btn add" onClick={onAddRow} type="button">
        Add row
      </button>
      <button className="dw-mini-btn add" onClick={onAddColumn} type="button">
        Add column
      </button>
      <button className="dw-mini-btn" onClick={onTranspose} type="button">
        Transpose
      </button>
      <button className="dw-mini-btn warn" onClick={onUndo} type="button">
        Undo
      </button>
      <span className="ml-auto rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-black text-muted">
        {rowCount} rows / {columnCount} columns
      </span>
    </div>
  )
}
