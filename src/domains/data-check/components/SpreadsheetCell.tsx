import { cn } from '../../../shared/utils/cn'

interface SpreadsheetCellProps {
  value: string
  onChange: (value: string) => void
}

function detectType(value: string) {
  if (!value.trim()) return 'empty'
  if (!Number.isNaN(Number(value))) return 'number'
  if (!Number.isNaN(Date.parse(value)) && /\d/.test(value)) return 'date'
  return 'text'
}

const typeClasses = {
  number: 'text-blue-700 bg-blue-50/50',
  date: 'text-emerald-700 bg-emerald-50/50',
  text: 'text-dark bg-white',
  empty: 'text-red-600 bg-red-50 ring-1 ring-inset ring-red-200',
}

export function SpreadsheetCell({ value, onChange }: SpreadsheetCellProps) {
  const type = detectType(value)

  return (
    <td className={cn('min-w-28 border-b border-r border-border p-0', typeClasses[type])}>
      <input
        className="min-h-9 w-full bg-transparent px-2 py-1.5 text-xs font-bold outline-none"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
    </td>
  )
}
