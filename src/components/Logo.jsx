import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="IT Recruiter home">
      <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill={light ? '#123044' : '#0B1C2C'} />
        <path d="M18 18h8v28h-8V18Z" fill="#E2B56A" />
        <path d="M30 18h18v7h-5.2V46H35.2V25H30v-7Z" fill="#E2B56A" />
        <circle cx="48.5" cy="18.5" r="4.5" fill="#7ED0C6" />
        <path d="M40 50.5 48.5 36l8.5 14.5H40Z" fill="#1F8A80" />
      </svg>
      <span className="brand-text">
        <strong>IT</strong>
        <em>Recruiter</em>
      </span>
    </Link>
  )
}
