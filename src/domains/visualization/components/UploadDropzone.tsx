import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { ROUTES } from '../../../shared/constants/routes'
import { formatBytes } from '../../../shared/utils/format'

export function UploadDropzone() {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)

  function handleFile(nextFile?: File) {
    if (!nextFile) return
    setFile(nextFile)
    // TODO: Replace UI-only state with parser call, then POST /api/datasets/upload.
  }

  return (
    <div
      className={`hcard flex min-h-[260px] flex-1 flex-col items-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
        dragging ? 'border-accent bg-indigo-50' : 'border-border bg-surface hover:border-accent hover:bg-indigo-50/40'
      }`}
      onDragLeave={() => setDragging(false)}
      onDragOver={(event) => {
        event.preventDefault()
        setDragging(true)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setDragging(false)
        handleFile(event.dataTransfer.files[0])
      }}
    >
      <input
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={(event) => handleFile(event.target.files?.[0])}
        ref={inputRef}
        type="file"
      />
      <button
        className="flex h-full w-full flex-1 flex-col items-center"
        onClick={() => inputRef.current?.click()}
        type="button"
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-white text-accent shadow-sm">
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M12 16V4m0 0 4 4m-4-4-4 4M4 17a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          </svg>
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <h3 className="text-base font-black text-dark">{file ? file.name : 'File upload'}</h3>
          <p className="mt-2 text-xs font-semibold leading-relaxed text-muted">
            {file ? `${formatBytes(file.size)} ready for mock import` : 'Drag a CSV or Excel file here, or click to select a file.'}
          </p>
        </div>
      </button>
      {file ? (
        <Button className="mt-5 w-full" onClick={() => navigate(ROUTES.dataCheck)}>
          Generate chart draft
        </Button>
      ) : (
        <span className="mt-5 inline-flex w-full justify-center rounded-xl bg-accent px-6 py-2.5 text-sm font-black text-white">
          Select file
        </span>
      )}
    </div>
  )
}
