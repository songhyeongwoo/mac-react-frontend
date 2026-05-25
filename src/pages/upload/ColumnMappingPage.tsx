import { Link } from 'react-router-dom'
import { ROUTES } from '../../shared/constants/routes'

const fields = ['Student name', 'Enroll date', 'Exit date', 'Teacher', 'Class']
const previewRows = [
  ['Name', 'Latitude', 'Longitude', 'TopisisScore', 'Response', 'Environment'],
  ['Goesan', '36.8152', '127.786', '0.72', '5', '7'],
  ['Jincheon', '36.8521', '127.4322', '0.63', '4', '6'],
  ['Eumseong', '36.9375', '127.69', '0.77', '6', '8'],
]

export function ColumnMappingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-surface text-dark">
      <header className="flex h-14 items-center justify-between border-b border-border bg-white px-8">
        <div className="flex items-center gap-4">
          <Link className="text-sm font-bold text-muted hover:text-dark" to={ROUTES.upload}>
            Back
          </Link>
          <span className="text-sm font-black text-dark">Column mapping</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-black text-muted">0% complete</span>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-border">
            <div className="h-full w-0 bg-accent" />
          </div>
        </div>
      </header>
      <section className="flex-1 overflow-y-auto px-8 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 rounded-2xl border border-border bg-white p-7">
            <h1 className="font-black text-dark">Map uploaded columns to required fields.</h1>
            <p className="mb-7 mt-1 text-sm font-semibold text-muted">
              This placeholder keeps the prototype mapping structure ready for upload validation.
            </p>
            <div className="grid gap-4 md:grid-cols-4">
              {fields.map((field) => (
                <label className="block text-sm font-black text-dark" key={field}>
                  {field}
                  <select className="inp mt-2 text-sm">
                    <option>Select column</option>
                    {previewRows[0].map((header) => (
                      <option key={header}>{header}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <div className="border-b border-border px-6 py-4">
              <h2 className="text-sm font-black text-dark">Data preview</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <tbody className="dt-body">
                  {previewRows.map((row, index) => (
                    <tr className={index === 0 ? 'dt-header' : ''} key={row.join('-')}>
                      {row.map((cell) => (index === 0 ? <th key={cell}>{cell}</th> : <td key={cell}>{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <footer className="flex justify-end border-t border-border bg-white px-8 py-4">
        <Link
          className="inline-flex rounded-xl bg-accent px-8 py-3 text-sm font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
          to={ROUTES.dataEditor}
        >
          Fill required columns
        </Link>
      </footer>
    </main>
  )
}
