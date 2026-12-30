import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty-state">
        <p className="eyebrow">404</p>
        <h1>This page is not on the map</h1>
        <p>The link may be outdated. Head home or browse current openings.</p>
        <div className="hero-actions">
          <Link to="/" className="btn btn-primary">
            Go home
          </Link>
          <Link to="/jobs" className="btn btn-ghost">
            View jobs
          </Link>
        </div>
      </div>
    </section>
  )
}
