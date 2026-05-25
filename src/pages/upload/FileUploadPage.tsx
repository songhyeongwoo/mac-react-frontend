import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../shared/constants/routes'
import { formatBytes } from '../../shared/utils/format'

export function FileUploadPage() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)

  return (
    <main className="flex min-h-screen flex-col bg-surface text-dark">
      <header className="flex h-14 items-center gap-4 border-b border-border bg-white px-8">
        <Link className="text-sm font-bold text-muted hover:text-dark" to={ROUTES.academyDataMethod}>
          Back
        </Link>
        <span className="text-sm font-black text-dark">Data upload</span>
      </header>
      <section className="flex flex-1 flex-col items-center justify-center px-8 py-16">
        <h1 className="text-center text-2xl font-black text-dark">Upload a file</h1>
        <p className="mb-10 mt-2 text-center text-sm font-semibold text-muted">
          CSV/XLSX parsing will be added later. This page only stores selected file UI state.
        </p>
        <div className="w-full max-w-xl">
          <button
            className="flex w-full flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-border bg-white p-14 text-center transition hover:border-accent hover:bg-indigo-50/40"
            onClick={() => inputRef.current?.click()}
            type="button"
          >
            <input
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              ref={inputRef}
              type="file"
            />
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-lg font-black text-white">
              UP
            </div>
            <div>
              <h2 className="font-black text-dark">{file ? file.name : 'Click to choose a file'}</h2>
              <p className="mt-1 text-xs font-semibold text-muted">
                {file ? `${formatBytes(file.size)} selected` : 'Supported later: CSV, XLSX'}
              </p>
            </div>
          </button>
          {file && (
            <Link
              className="mt-6 inline-flex w-full justify-center rounded-xl bg-accent py-4 text-sm font-black text-white shadow-md shadow-accent/20 transition hover:bg-indigo-700"
              to={ROUTES.uploadColumnMapping}
            >
              Next step
            </Link>
          )}
          <div className="mt-4 rounded-xl border border-border bg-white p-5">
            <h3 className="mb-3 text-xs font-black text-dark">Upload notes</h3>
            <ul className="space-y-1.5 text-xs font-semibold text-muted">
              <li>First row is assumed to contain headers.</li>
              <li>UTF-8 CSV is recommended for Korean text.</li>
              <li>Column mapping will validate required fields later.</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
