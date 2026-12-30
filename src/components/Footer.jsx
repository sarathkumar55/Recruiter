import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p>
            SKANOVA is a staffing firm. We staff healthcare, manufacturing, finance, technology,
            and other industries, and we help professionals find contract and full-time work.
          </p>
        </div>
        <div>
          <h3>Find Work</h3>
          <Link to="/jobs">Search jobs</Link>
          <Link to="/candidates">Candidate support</Link>
          <Link to="/contact">Submit your resume</Link>
        </div>
        <div>
          <h3>Solutions</h3>
          <Link to="/services">Talent solutions</Link>
          <Link to="/employers">Hire talent</Link>
          <Link to="/payments">Payments</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
          <a href="mailto:hello@skanova.com">hello@skanova.com</a>
          <a href="tel:+18005550148">+1 (800) 555-0148</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 SKANOVA. All rights reserved.</p>
        <p>Equal opportunity staffing for employers and candidates.</p>
      </div>
    </footer>
  )
}
