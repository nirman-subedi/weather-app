export const CITIES = [
  { id: 'kathmandu', label: 'Kathmandu, Nepal', query: 'Kathmandu' },
  { id: 'pokhara', label: 'Pokhara, Nepal', query: 'Pokhara' },
  { id: 'hetauda', label: 'Hetauda, Nepal', query: 'Hetauda' },
  { id: 'sindhuli', label: 'Sindhuli, Nepal', query: 'Sindhuli' },
  { id: 'dubai', label: 'Dubai, UAE', query: 'Dubai' },
  { id: 'tokyo', label: 'Tokyo, Japan', query: 'Tokyo' }
]

export default function CitySelect({ value, onChange, disabled }) {
  return (
    <div className="city-select-wrap">
      <label htmlFor="city-select" className="city-select-label">
        Choose a location
      </label>
      <select
        id="city-select"
        className="city-select"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {CITIES.map((city) => (
          <option key={city.id} value={city.id}>
            {city.label}
          </option>
        ))}
      </select>
    </div>
  )
}
