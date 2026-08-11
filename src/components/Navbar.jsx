import { NavLink } from 'react-router-dom'
import { usePreferences } from '../context/PreferencesContext.jsx'

export default function Navbar() {
  const { unit, toggleUnit } = usePreferences()

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-mark" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="26" height="26">
            <circle cx="18" cy="18" r="10" fill="#ffd76a" />
            <path
              d="M12 30c-4.4 0-8 3.2-8 7.2 0 .3.3.6.6.6h30.8c4.3 0 7.6-3 7.6-6.8 0-3.6-3-6.6-6.9-6.8-.6-5.4-5.5-9.6-11.4-9.6-4.4 0-8.3 2.4-10.1 5.9-.6-.2-1.2-.3-1.9-.3-.5 0-1 0-1.7.2"
              fill="#ffffff"
              opacity="0.95"
            />
          </svg>
        </span>
        <span className="navbar-title">SkyWatch Nepal</span>
      </div>

      <nav className="navbar-links" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Home
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          About
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Contact
        </NavLink>
      </nav>

      <button
        type="button"
        className="unit-toggle"
        onClick={toggleUnit}
        aria-label={`Switch temperature unit, currently ${unit === 'C' ? 'Celsius' : 'Fahrenheit'}`}
      >
        <span className={unit === 'C' ? 'unit-pill active' : 'unit-pill'}>°C</span>
        <span className={unit === 'F' ? 'unit-pill active' : 'unit-pill'}>°F</span>
      </button>
    </header>
  )
}
