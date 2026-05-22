import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks, bookingUrl } from '../../data/navigation'
import Button from '../ui/Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-sm border-b border-sage/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display text-xl text-charcoal tracking-wide">
          Happy Core <span className="text-sage">Pilates</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-body text-sm tracking-wide transition-colors ${isActive ? 'text-sage font-medium' : 'text-charcoal/70 hover:text-sage'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button href={bookingUrl} variant="primary">Book a Class</Button>
        </nav>

        {/* Mobile hamburger */}
        <button className="md:hidden text-charcoal" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-cream border-t border-sage/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <NavLink key={link.path} to={link.path} onClick={() => setOpen(false)}
              className="font-body text-sm text-charcoal/80 hover:text-sage">
              {link.label}
            </NavLink>
          ))}
          <Button href={bookingUrl} variant="primary" className="self-start">Book a Class</Button>
        </div>
      )}
    </header>
  )
}
