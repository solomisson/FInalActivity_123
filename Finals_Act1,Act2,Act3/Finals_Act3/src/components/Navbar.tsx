import { NavLink } from 'react-router-dom'
import { useTheme, Theme } from '../context/ThemeContext'
import './Navbar.css'

const themes: { value: Theme; label: string }[] = [
  { value: 'midnight', label: '🌙 Violet' },
  { value: 'emerald', label: '🌿 Emerald' },
  { value: 'solarized', label: '☀️ Solar' },
]

export default function Navbar() {
  const { theme, setTheme } = useTheme()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-dot">LK</div>
        Lim Kim Carlo
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Contact Me
          </NavLink>
        </li>
      </ul>
      <div className="theme-switcher">
        {themes.map((t) => (
          <button
            key={t.value}
            className={`theme-btn ${theme === t.value ? 'theme-btn-active' : ''}`}
            onClick={() => setTheme(t.value)}
            title={t.label}
          >
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
