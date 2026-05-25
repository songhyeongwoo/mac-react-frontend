import { useState } from 'react'
import { InquiryDatasetTable } from '../../academy/components/InquiryDatasetTable'
import { StudentDatasetTable } from '../../academy/components/StudentDatasetTable'

type DatasetTab = 'students' | 'inquiry'

export function RawDataTab() {
  const [datasetTab, setDatasetTab] = useState<DatasetTab>('students')

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-border bg-white px-6 py-3">
        <button className="rounded-lg bg-accent px-4 py-2 text-xs font-black text-white hover:bg-indigo-700" type="button">
          Add row
        </button>
        <button className="rounded-lg border border-border px-4 py-2 text-xs font-black text-dark hover:bg-surface" type="button">
          Add score
        </button>
        <button className="rounded-lg border border-border px-4 py-2 text-xs font-black text-muted hover:bg-surface" type="button">
          CSV upload
        </button>
        <div className="ml-auto flex items-center gap-3 text-xs font-semibold text-muted">
          <span>Encoding: UTF-8</span>
          <span>Mock state only</span>
        </div>
      </div>
      <div className="bg-white px-6 pt-3">
        <div className="flex gap-2">
          {[
            ['students', 'Student dataset'],
            ['inquiry', 'Inquiry dataset'],
          ].map(([id, label]) => (
            <button
              className={`rounded-lg px-4 py-2 text-xs font-black transition ${
                datasetTab === id ? 'bg-dark text-white' : 'border border-border text-muted hover:bg-surface'
              }`}
              key={id}
              onClick={() => setDatasetTab(id as DatasetTab)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-surface p-6">
        {datasetTab === 'students' ? <StudentDatasetTable /> : <InquiryDatasetTable />}
      </div>
    </section>
  )
}
