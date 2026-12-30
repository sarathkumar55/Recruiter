import { Link } from 'react-router-dom'

export default function JobCard({ job }) {
  const initials = job.company
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div className="job-identity">
          <span className="job-avatar" aria-hidden="true">
            {initials}
          </span>
          <div>
            <span className="pill">{job.industry}</span>
            <p className="job-company">
              {job.company} · {job.location}
            </p>
          </div>
        </div>
        <span className="muted">{job.posted}</span>
      </div>
      <h3>
        <Link to={`/jobs/${job.id}`}>{job.title}</Link>
      </h3>
      <p className="job-summary">{job.summary}</p>
      <div className="tag-row">
        {job.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="tag">
            {skill}
          </span>
        ))}
      </div>
      <div className="job-card-meta">
        <span>{job.workMode}</span>
        <span>{job.type}</span>
        <strong>{job.salary}</strong>
      </div>
      <div className="job-card-actions">
        <Link to={`/jobs/${job.id}`} className="btn btn-ghost">
          View role
        </Link>
        <Link to={`/apply/${job.id}`} className="btn btn-primary">
          Apply now
        </Link>
      </div>
    </article>
  )
}
