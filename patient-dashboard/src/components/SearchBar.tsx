
type Props = {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search patients by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search patients"
      />
    </div>
  )
}
