import { useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ContactModal } from './ContactModal'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/admission', label: 'Admissions' },
  { to: '/news', label: 'News' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [contactOpen, setContactOpen] = useState(false)

  const linkClass = useMemo(
    () => (isActive: boolean) =>
      [
        'rounded-lg px-3 py-2 text-sm font-medium transition',
        isActive
          ? 'bg-white text-indigo-800'
          : 'text-white hover:bg-white/20',
      ].join(' '),
    [],
  )

  return (
    <header className="sticky top-0 z-20 border-b border-sky-200 bg-gradient-to-r from-indigo-800 via-sky-700 to-cyan-600 text-white shadow-lg backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/rehoboth-logo.png"
            alt="Rehoboth College logo"
            className="size-10 rounded-xl border border-white/30 bg-white object-contain p-1"
          />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">
              Rehoboth School
            </div>
            <div className="text-xs text-cyan-100">Knowledge • Character</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              className={({ isActive }) => linkClass(isActive)}
            >
              {i.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden rounded-lg border border-white/30 bg-white/10 px-3 py-2 text-sm font-medium text-white hover:bg-white/20 md:inline-flex"
            onClick={() => setContactOpen(true)}
          >
            Contact
          </button>
          <Link
            to="/login"
            className="inline-flex rounded-lg bg-emerald-400 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-emerald-300"
          >
            Login
          </Link>
        </div>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  )
}

