import { useEffect, useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import PatientCard from '../components/PatientCard'
import Modal from '../components/Modal'
import AddPatientForm from '../components/AddPatientForm'

export type Patient = {
  id: number
  name: string
  age: number
  contact: string
  email?: string
  phone?: string
  address?: string
}

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(
    null,
  )

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`)
        const users = (await res.json()) as Array<{
          id: number
          name: string
          email: string
          phone: string
          address?: { street?: string; suite?: string; city?: string }
        }>

        const mapped: Patient[] = users.map((u) => ({
          id: u.id,
          name: u.name,
          age: 20 + ((u.id * 7) % 51),
          contact: u.phone ?? u.email,
          email: u.email,
          phone: u.phone,
          address: u.address
            ? `${u.address.street ?? ''} ${u.address.suite ?? ''}, ${u.address.city ?? ''}`.trim()
            : undefined,
        }))
        setPatients(mapped)
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : 'Unknown error'
        setError(msg)
      } finally {
        setLoading(false)
      }
    }

    fetchPatients()
  }, [])

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return patients
    return patients.filter((p) => p.name.toLowerCase().includes(q))
  }, [patients, searchQuery])

  const handleAddPatient = (partial: Omit<Patient, 'id'>) => {
    setPatients((prev) => [
      {
        id: prev.length ? Math.max(...prev.map((p) => p.id)) + 1 : 1,
        ...partial,
      },
      ...prev,
    ])
  }

  return (
    <div className="container">
      <div className="patients-toolbar">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <div className="add-form-wrapper">
        <AddPatientForm onAdd={handleAddPatient} />
      </div>

      {loading && <div className="status info">Loading patients…</div>}
      {error && (
        <div className="status error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="patient-grid">
          {filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onViewDetails={() => setSelectedPatient(patient)}
            />
          ))}
          {!filteredPatients.length && (
            <div className="status muted">No patients match your search.</div>
          )}
        </div>
      )}

      <Modal open={!!selectedPatient} onClose={() => setSelectedPatient(null)}>
        {selectedPatient && (
          <div className="patient-details">
            <h3>{selectedPatient.name}</h3>
            <p>
              <strong>Age:</strong> {selectedPatient.age}
            </p>
            <p>
              <strong>Contact:</strong> {selectedPatient.contact}
            </p>
            {selectedPatient.email && (
              <p>
                <strong>Email:</strong> {selectedPatient.email}
              </p>
            )}
            {selectedPatient.phone && (
              <p>
                <strong>Phone:</strong> {selectedPatient.phone}
              </p>
            )}
            {selectedPatient.address && (
              <p>
                <strong>Address:</strong> {selectedPatient.address}
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
