import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p>
            IT Recruiter helps companies hire technology talent and helps IT professionals
            find work that fits their skills, location, and career goals.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/jobs">Open jobs</Link>
          <Link to="/services">Services</Link>
          <Link to="/employers">Hire talent</Link>
          <Link to="/candidates">Find a role</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/payments">Payments</Link>
          <a href="mailto:hello@itrecruiter.com">hello@itrecruiter.com</a>
          <a href="tel:+18005550148">+1 (800) 555-0148</a>
        </div>
        <div>
          <h3>Offices</h3>
          <p>New York · Austin · Chicago</p>
          <p>Remote coverage for distributed teams</p>
          <p>Monday–Friday, 8:00 AM–6:00 PM</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 IT Recruiter. All rights reserved.</p>
        <p>Equal opportunity recruiting for employers and candidates.</p>
      </div>
    </footer>
  )
}
