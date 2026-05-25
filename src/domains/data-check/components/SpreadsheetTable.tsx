import { SpreadsheetCell } from './SpreadsheetCell'

interface SpreadsheetTableProps {
  headers: string[]
  rows: string[][]
  onHeaderChange?: (index: number, value: string) => void
  onCellChange?: (rowIndex: number, columnIndex: number, value: string) => void
}

export function SpreadsheetTable({ headers, rows, onHeaderChange, onCellChange }: SpreadsheetTableProps) {
  return (
    <div className="flex-1 overflow-auto bg-surface p-4">
      <div className="inline-block min-h-full min-w-full overflow-visible rounded-xl border border-border bg-white shadow-sm">
        <table className="w-max min-w-full border-separate border-spacing-0 text-left text-xs">
          <thead>
            <tr>
              <th className="sticky left-0 top-0 z-20 w-14 border-b border-r border-border bg-surface px-3 py-2 text-center font-black text-slate-400">
                #
              </th>
              {headers.map((header, index) => (
                <th className="sticky top-0 z-10 min-w-28 border-b border-r border-border bg-surface p-0" key={`${header}-${index}`}>
                  <input
                    className="w-full bg-transparent px-2 py-2 text-xs font-black text-dark outline-none"
                    onChange={(event) => onHeaderChange?.(index, event.target.value)}
                    value={header}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                <td className="sticky left-0 z-10 w-14 border-b border-r border-border bg-surface px-3 py-2 text-center text-xs font-black text-slate-400">
                  {rowIndex + 1}
                </td>
                {headers.map((_, columnIndex) => (
                  <SpreadsheetCell
                    key={`${rowIndex}-${columnIndex}`}
                    onChange={(value) => onCellChange?.(rowIndex, columnIndex, value)}
                    value={row[columnIndex] ?? ''}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
