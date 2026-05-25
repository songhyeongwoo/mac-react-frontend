import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { ROUTES } from '../../../shared/constants/routes'
import { SubjectTagInput } from './SubjectTagInput'

export function AcademyInfoForm() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState(['Math', 'English'])

  return (
    <form
      className="w-full max-w-lg rounded-2xl border border-border bg-white p-10 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault()
        navigate(ROUTES.academyDataType)
      }}
    >
      <h1 className="text-center text-xl font-black text-dark">Enter academy information</h1>
      <p className="mb-8 mt-2 text-center text-sm font-semibold text-muted">
        Academy metadata will later be attached to projects and dataset presets.
      </p>
      <div className="space-y-6">
        <label className="block text-sm font-black text-dark">
          Academy name
          <input className="inp mt-2" placeholder="MAC Learning Center" type="text" />
        </label>
        <label className="block text-sm font-black text-dark">
          Subjects
          <div className="mt-2">
            <SubjectTagInput onChange={setSubjects} subjects={subjects} />
          </div>
        </label>
        <Button className="w-full py-3.5" type="submit">
          Next
        </Button>
      </div>
    </form>
  )
}
