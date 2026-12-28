import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/services', label: 'Services' },
  { to: '/employers', label: 'Employers' },
  { to: '/candidates', label: 'Candidates' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/payments', label: 'Payments' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <p>IT staffing for software, cloud, data, security, and leadership roles</p>
          <div className="topbar-links">
            <a href="tel:+18005550148">+1 (800) 555-0148</a>
            <a href="mailto:hello@itrecruiter.com">hello@itrecruiter.com</a>
          </div>
        </div>
      </div>
      <div className="container header-inner">
        <Logo />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`site-nav ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/jobs" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Browse jobs
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
