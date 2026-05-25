import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DataCheckGuidePanel } from '../../domains/data-check/components/DataCheckGuidePanel'
import { DataCheckToolbar } from '../../domains/data-check/components/DataCheckToolbar'
import { SpreadsheetTable } from '../../domains/data-check/components/SpreadsheetTable'
import { CreateFlowHeader } from '../../domains/visualization/components/CreateFlowHeader'
import { ROUTES } from '../../shared/constants/routes'

const initialHeaders = ['Quarter', 'Revenue', 'Growth', 'Segment']
const initialRows = [
  ['Q1', '120', '6', 'Starter'],
  ['Q2', '188', '11', 'Growth'],
  ['Q3', '164', '8', 'Retention'],
  ['Q4', '230', '', 'Expansion'],
]

export function DataCheckPage() {
  const [headers, setHeaders] = useState(initialHeaders)
  const [rows, setRows] = useState(initialRows)
  const [firstRowHeader, setFirstRowHeader] = useState(true)
  const [search, setSearch] = useState('')
  const [history, setHistory] = useState<Array<{ headers: string[]; rows: string[][] }>>([])

  function remember() {
    setHistory((items) => [...items, { headers, rows }].slice(-10))
  }

  const filteredRows = useMemo(() => {
    if (!search) return rows
    return rows.filter((row) => row.join(' ').toLowerCase().includes(search.toLowerCase()))
  }, [rows, search])

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-surface text-dark">
      <CreateFlowHeader
        action={
          <Link
            className="inline-flex rounded-xl bg-accent px-3 py-2 text-xs font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
            to={ROUTES.dashboard}
          >
            Next: chart
          </Link>
        }
        activeStep={1}
        backTo={ROUTES.newVisualization}
        title="Check and clean data"
      />
      <div className="flex min-h-0 flex-1">
        <DataCheckGuidePanel />
        <section className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <DataCheckToolbar
            columnCount={headers.length}
            firstRowHeader={firstRowHeader}
            onAddColumn={() => {
              remember()
              setHeaders((items) => [...items, `Column ${items.length + 1}`])
              setRows((items) => items.map((row) => [...row, '']))
            }}
            onAddRow={() => {
              remember()
              setRows((items) => [...items, Array.from({ length: headers.length }, () => '')])
            }}
            onFirstRowHeaderChange={setFirstRowHeader}
            onSearchChange={setSearch}
            onTranspose={() => {
              remember()
              const matrix = [headers, ...rows]
              const transposed = matrix[0].map((_, columnIndex) => matrix.map((row) => row[columnIndex] ?? ''))
              setHeaders(transposed[0])
              setRows(transposed.slice(1))
            }}
            onUndo={() => {
              const previous = history.at(-1)
              if (!previous) return
              setHeaders(previous.headers)
              setRows(previous.rows)
              setHistory((items) => items.slice(0, -1))
            }}
            rowCount={rows.length}
            search={search}
          />
          <SpreadsheetTable
            headers={headers}
            onCellChange={(rowIndex, columnIndex, value) => {
              remember()
              setRows((items) =>
                items.map((row, currentRowIndex) =>
                  currentRowIndex === rowIndex ? row.map((cell, currentColumnIndex) => (currentColumnIndex === columnIndex ? value : cell)) : row,
                ),
              )
            }}
            onHeaderChange={(index, value) => {
              remember()
              setHeaders((items) => items.map((header, currentIndex) => (currentIndex === index ? value : header)))
            }}
            rows={filteredRows}
          />
        </section>
      </div>
    </main>
  )
}
