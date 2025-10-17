import { useState } from 'react'
import type { Patient } from '../pages/Patients'

type Props = {
  onAdd: (patient: Omit<Patient, 'id'>) => void
}

export default function AddPatientForm({ onAdd }: Props) {
  const [name, setName] = useState('')
  const [age, setAge] = useState<number | ''>('')
  const [contact, setContact] = useState('')

  const canSubmit = name.trim().length > 1 && typeof age === 'number' && age > 0 && contact.trim().length > 3

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    onAdd({ name: name.trim(), age: Number(age), contact: contact.trim() })
    setName('')
    setAge('')
    setContact('')
  }

  return (
    <form className="add-patient-form" onSubmit={handleSubmit}>
      <h3>Add New Patient</h3>
      <div className="form-row">
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Age
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
            required
            min={1}
          />
        </label>
        <label>
          Contact
          <input value={contact} onChange={(e) => setContact(e.target.value)} required />
        </label>
        <button className="btn primary" type="submit" disabled={!canSubmit}>
          Add Patient
        </button>
      </div>
    </form>
  )
}
