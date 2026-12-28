import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const tips = [
  { title: 'Lead with outcomes', text: 'Show the systems you improved, the incidents you resolved, and the products you shipped.' },
  { title: 'Name the stack clearly', text: 'List languages, cloud platforms, and tools you have used in production, not only in coursework.' },
  { title: 'Be specific about location', text: 'Tell us if you want remote, hybrid, or on-site work, and which cities you will consider.' },
  { title: 'Prepare for practical interviews', text: 'Tech interviews often include a conversation about tradeoffs, not only trivia.' },
]

const journey = [
  { number: '01', title: 'Share your goals', text: 'Send a resume and the kind of role, location, and compensation you want.' },
  { number: '02', title: 'Review the fit', text: 'A recruiter discusses your background and only presents roles you approve.' },
  { number: '03', title: 'Interview with prep', text: 'We coordinate schedules and help you prepare for technical and hiring-manager conversations.' },
  { number: '04', title: 'Offer and start', text: 'We support offer review, notice periods, and the first weeks of a new role or contract.' },
]

export default function Candidates() {
  return (
    <>
      <PageHero
        eyebrow="For candidates"
        title="A recruiter on your side of the job search"
        text="We represent technologists looking for full-time, contract, and contract-to-hire roles. You get honest feedback, interview prep, and introductions that match your experience."
      >
        <div className="hero-actions">
          <Link to="/jobs" className="btn btn-primary">
            Browse open jobs
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Send your resume
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Candidate support</p>
            <h2>How we support your search</h2>
            <p>
              Share your resume and the kind of work you want. An IT Recruiter specialist will review your
              background, discuss compensation expectations, and only submit you to roles you
              approve.
            </p>
            <ul className="check-list">
              <li>Confidential searches while you are employed</li>
              <li>Interview scheduling and preparation</li>
              <li>Offer review and start-date coordination</li>
              <li>Contract assignment support after you begin</li>
            </ul>
            <div className="hero-actions">
              <Link to="/jobs" className="btn btn-primary">
                Browse open jobs
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Send your resume
              </Link>
            </div>
          </div>
          <div className="card-grid">
            {tips.map((item) => (
              <article key={item.title} className="info-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Your search</p>
              <h2>A simple path from first conversation to start date</h2>
            </div>
          </div>
          <div className="card-grid four">
            {journey.map((step) => (
              <article key={step.number} className="step-card">
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
