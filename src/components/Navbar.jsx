import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  isActive ? 'text-sky font-medium' : 'text-slate-300 hover:text-white'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-ink sticky top-0 z-20 border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-lg sm:text-xl font-semibold text-white">
          Muhammad Kaif
        </Link>

        <ul className="hidden md:flex gap-7">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-white text-sm border border-white/30 rounded-lg px-3 py-1.5"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden px-5 pb-5 space-y-3">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}