import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'

const menus = [
  {
    label: 'Find Work',
    to: '/candidates',
    items: [
      { to: '/jobs', label: 'Search jobs' },
      { to: '/candidates', label: 'Candidate support' },
      { to: '/contact', label: 'Submit your resume' },
    ],
  },
  {
    label: 'Solutions',
    to: '/services',
    items: [
      { to: '/services', label: 'All solutions' },
      { to: '/employers', label: 'Hire talent' },
      { to: '/payments', label: 'Pay an invoice' },
    ],
  },
]

const links = [
  { to: '/jobs', label: 'Jobs' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/payments', label: 'Payments' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let frame
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 24)
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  const closeMenu = (event) => {
    setOpen(false)
    if (event.detail > 0) event.currentTarget.blur()
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar-inner">
          <p>SKANOVA staffing for employers and candidates across industries</p>
          <div className="topbar-links">
            <a href="tel:+18005550148">+1 (800) 555-0148</a>
            <a href="mailto:hello@skanova.com">hello@skanova.com</a>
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
          {menus.map((menu) => (
            <div key={menu.label} className="nav-item">
              <NavLink to={menu.to} onClick={closeMenu}>
                {menu.label}
              </NavLink>
              <div className="nav-dropdown">
                {menu.items.map((item) => (
                  <NavLink key={item.to + item.label} to={item.to} onClick={closeMenu}>
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/jobs" className="btn btn-primary nav-cta" onClick={closeMenu}>
            Find jobs
          </NavLink>
        </nav>
      </div>
      <div className="header-line" aria-hidden="true">
        <span ref={progressRef} />
      </div>
    </header>
  )
}
