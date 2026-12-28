import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const reasons = [
  'Shortlists built from screened, interested candidates',
  'Compensation guidance based on current market data',
  'Coverage for remote, hybrid, and on-site roles',
  'Support for W-2 contract and full-time hiring',
  'Replacement commitment on eligible direct-hire placements',
]

const process = [
  { number: '01', title: 'Role briefing', text: 'We capture the stack, outcomes, interview loop, and compensation range before outreach begins.' },
  { number: '02', title: 'Market search', text: 'Recruiters source, screen, and confirm interest, location, and work authorization.' },
  { number: '03', title: 'Shortlist', text: 'You receive a small set of candidates with notes on fit, availability, and salary expectations.' },
  { number: '04', title: 'Offer support', text: 'We help close the hire and stay available through the first weeks of onboarding.' },
]

export default function Employers() {
  return (
    <>
      <PageHero
        eyebrow="For employers"
        title="Hire IT talent without slowing the rest of the business"
        text="IT Recruiter partners with hiring managers, talent acquisition teams, and founders who need reliable technology hiring."
      >
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary">
            Request talent
          </Link>
          <Link to="/services" className="btn btn-secondary">
            View services
          </Link>
          <Link to="/payments" className="btn btn-secondary">
            Pay an invoice
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Why teams call us</p>
            <h2>A recruiting partner that stays close to the work</h2>
            <p>
              We start with a briefing on the team, the stack, and the outcomes the hire must
              deliver. Then we search, screen, and present candidates who can do the job and
              communicate clearly with the people they will work beside.
            </p>
            <ul className="check-list">
              {reasons.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary">
              Request talent
            </Link>
          </div>
          <div className="card-grid">
            <article className="info-card">
              <h3>Startup and scale-up teams</h3>
              <p>Find builders who can ship, document, and grow with a changing product.</p>
            </article>
            <article className="info-card">
              <h3>Enterprise IT organizations</h3>
              <p>Staff modernization programs, support desks, and platform teams with proven specialists.</p>
            </article>
            <article className="info-card">
              <h3>Regulated industries</h3>
              <p>Hire people who understand audit trails, access control, and careful change management.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Hiring process</p>
              <h2>From briefing to start date</h2>
            </div>
          </div>
          <div className="card-grid four">
            {process.map((step) => (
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
