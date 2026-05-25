import { useState } from 'react'
import { StudentReportModal } from './StudentReportModal'

const rows = [
  { name: 'Min Kim', teacher: 'J. Lee', className: 'A1', phone: '010-0000-0000' },
  { name: 'Seo Park', teacher: 'Y. Choi', className: 'B2', phone: '010-1111-1111' },
]

export function StudentDatasetTable() {
  const [reportStudent, setReportStudent] = useState('')

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="dt-header">
              <th>#</th>
              <th>Student name</th>
              <th>Enroll date</th>
              <th>Teacher</th>
              <th>Class</th>
              <th>Contact</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody className="dt-body">
            {rows.map((row, index) => (
              <tr key={row.name}>
                <td>{index + 1}</td>
                <td>
                  <input className="w-full bg-transparent text-xs font-semibold outline-none" defaultValue={row.name} />
                </td>
                <td>
                  <input className="w-full bg-transparent text-xs font-semibold text-muted outline-none" type="date" />
                </td>
                <td>
                  <input className="w-full bg-transparent text-xs font-semibold outline-none" defaultValue={row.teacher} />
                </td>
                <td>
                  <input className="w-full bg-transparent text-xs font-semibold outline-none" defaultValue={row.className} />
                </td>
                <td>
                  <input className="w-full bg-transparent text-xs font-semibold outline-none" defaultValue={row.phone} />
                </td>
                <td>
                  <button className="rounded-lg px-2 py-1 text-xs font-black text-accent hover:bg-accent/10" onClick={() => setReportStudent(row.name)} type="button">
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <StudentReportModal onClose={() => setReportStudent('')} open={Boolean(reportStudent)} studentName={reportStudent} />
    </>
  )
}
