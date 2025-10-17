import type { Patient } from '../pages/Patients'

type Props = {
  patient: Patient
  onViewDetails: () => void
}

export default function PatientCard({ patient, onViewDetails }: Props) {
  return (
    <div className="patient-card">
      <div className="patient-avatar" aria-hidden>
        {patient.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
      </div>
      <div className="patient-info">
        <h4 className="patient-name">{patient.name}</h4>
        <p className="patient-meta">
          <span>Age: {patient.age}</span>
        </p>
        <p className="patient-contact">{patient.contact}</p>
      </div>
      <div className="patient-actions">
        <button className="btn" onClick={onViewDetails}>
          View Details
        </button>
      </div>
    </div>
  )
}
