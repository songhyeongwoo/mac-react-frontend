import { Modal } from '../../../shared/components/Modal'

interface StudentReportModalProps {
  open: boolean
  studentName: string
  onClose: () => void
}

export function StudentReportModal({ open, studentName, onClose }: StudentReportModalProps) {
  return (
    <Modal className="max-w-4xl" onClose={onClose} open={open} title={`${studentName || 'Student'} report`}>
      <div className="p-7">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-xs font-black text-muted">MAC ACADEMY</p>
            <h2 className="mt-1 text-2xl font-black text-dark">{studentName || 'Sample student'}</h2>
            <p className="mt-1 text-xs font-semibold text-muted">Subject diagnosis and action plan placeholder.</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-black text-accent">86</div>
            <p className="text-xs font-semibold text-muted">/ 100 average</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Strength', 'Strong algebra accuracy and consistent homework completion.'],
            ['Weakness', 'Geometry proof steps need more structured review.'],
            ['Action plan', 'Schedule focused review and compare progress next month.'],
          ].map(([title, body]) => (
            <div className="rounded-2xl border border-border bg-surface p-5" key={title}>
              <h3 className="text-sm font-black text-dark">{title}</h3>
              <p className="mt-3 text-xs font-semibold leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  )
}
