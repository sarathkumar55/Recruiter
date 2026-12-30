import { Link, useParams } from 'react-router-dom'
import { getJobById, jobs } from '../data/jobs'
import JobCard from '../components/JobCard'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

export default function JobDetail() {
  const { id } = useParams()
  const job = getJobById(id)

  if (!job) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1>Role not found</h1>
          <p>This opening may have been filled. Browse current jobs to see what is hiring now.</p>
          <Link to="/jobs" className="btn btn-primary">
            Back to jobs
          </Link>
        </div>
      </section>
    )
  }

  const related = jobs.filter((item) => item.industry === job.industry && item.id !== job.id).slice(0, 2)

  return (
    <>
      <section className="page-hero job-hero page-hero-photo">
        <img className="page-hero-bg" src={media.jobHero} alt="" />
        <div className="container page-hero-copy">
          <p className="eyebrow">{job.industry}</p>
          <h1>{job.title}</h1>
          <p className="lead">
            {job.company} · {job.location} · {job.workMode}
          </p>
          <div className="job-hero-meta">
            <span>{job.type}</span>
            <span>{job.experience}</span>
            <span>{job.salary}</span>
            <span>Posted {job.posted}</span>
          </div>
          <div className="hero-actions">
            <Link to={`/apply/${job.id}`} className="btn btn-primary">
              Apply for this role
            </Link>
            <Link to="/jobs" className="btn btn-secondary">
              Back to jobs
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <Reveal>
          <article className="detail-main">
            <h2>About the role</h2>
            <p>{job.description}</p>
            <h2>What you will do</h2>
            <ul>
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>What we are looking for</h2>
            <ul>
              {job.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Benefits</h2>
            <ul>
              {job.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          </Reveal>
          <Reveal delay={80}>
          <aside className="detail-side">
            <h3>Role snapshot</h3>
            <dl>
              <div>
                <dt>Company</dt>
                <dd>{job.company}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{job.location}</dd>
              </div>
              <div>
                <dt>Work mode</dt>
                <dd>{job.workMode}</dd>
              </div>
              <div>
                <dt>Employment</dt>
                <dd>{job.type}</dd>
              </div>
              <div>
                <dt>Compensation</dt>
                <dd>{job.salary}</dd>
              </div>
            </dl>
            <div className="tag-row">
              {job.skills.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
            <Link to={`/apply/${job.id}`} className="btn btn-primary btn-block">
              Apply now
            </Link>
          </aside>
          </Reveal>
        </div>
      </section>
      {related.length ? (
        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <h2>Similar roles</h2>
            </div>
            <div className="job-grid">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 50}>
                  <JobCard job={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
