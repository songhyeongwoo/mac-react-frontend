const rows = [
  { name: 'Alex Han', school: 'North High', source: 'Referral', status: 'Pending' },
  { name: 'Dana Shin', school: 'West Middle', source: 'Search', status: 'Registered' },
]

export function InquiryDatasetTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[820px] text-left">
        <thead>
          <tr className="dt-header">
            <th>#</th>
            <th>Inquiry name</th>
            <th>School</th>
            <th>Grade</th>
            <th>Contact</th>
            <th>Inquiry date</th>
            <th>Source</th>
            <th>Registration</th>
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
                <input className="w-full bg-transparent text-xs font-semibold outline-none" defaultValue={row.school} />
              </td>
              <td>
                <input className="w-full bg-transparent text-xs font-semibold outline-none" placeholder="Grade" />
              </td>
              <td>
                <input className="w-full bg-transparent text-xs font-semibold outline-none" placeholder="010-0000-0000" />
              </td>
              <td>
                <input className="w-full bg-transparent text-xs font-semibold text-muted outline-none" type="date" />
              </td>
              <td>
                <input className="w-full bg-transparent text-xs font-semibold outline-none" defaultValue={row.source} />
              </td>
              <td>
                <select className="w-full bg-transparent text-xs font-black outline-none" defaultValue={row.status}>
                  <option>Pending</option>
                  <option>Registered</option>
                  <option>Lost</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
