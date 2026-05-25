import { useState } from 'react'

interface SubjectTagInputProps {
  subjects: string[]
  onChange: (subjects: string[]) => void
}

export function SubjectTagInput({ subjects, onChange }: SubjectTagInputProps) {
  const [value, setValue] = useState('')

  function addSubject() {
    const next = value.trim()
    if (!next || subjects.includes(next)) return
    onChange([...subjects, next])
    setValue('')
  }

  return (
    <div>
      <div className="mb-3 flex min-h-9 flex-wrap gap-2">
        {subjects.map((subject) => (
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-black text-accent" key={subject}>
            {subject}
            <button
              className="text-accent/70 hover:text-accent"
              onClick={() => onChange(subjects.filter((item) => item !== subject))}
              type="button"
            >
              x
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="inp flex-1"
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              addSubject()
            }
          }}
          placeholder="Math"
          value={value}
        />
        <button className="rounded-xl bg-accent px-4 py-2.5 text-sm font-black text-white hover:bg-indigo-700" onClick={addSubject} type="button">
          Add
        </button>
      </div>
    </div>
  )
}
