import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const reasons = [
  'Shortlists built from screened, interested candidates',
  'Compensation guidance based on current market data',
  'Coverage for remote, hybrid, and on-site roles',
  'Support for contract and full-time hiring',
  'Replacement commitment on eligible direct-hire placements',
]

const process = [
  { number: '01', title: 'Role briefing', text: 'We capture the work, outcomes, interview loop, and compensation range before outreach begins.' },
  { number: '02', title: 'Market search', text: 'Our team sources, screens, and confirms interest, location, and work authorization.' },
  { number: '03', title: 'Shortlist', text: 'You receive a small set of candidates with notes on fit, availability, and salary expectations.' },
  { number: '04', title: 'Offer support', text: 'We help close the hire and stay available through the first weeks of onboarding.' },
]

export default function Employers() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Staff the roles that keep the rest of the business moving"
        text="SKANOVA is a staffing partner for hiring managers, talent teams, and founders. We staff healthcare, manufacturing, finance, technology, and more."
        image={media.employersHero}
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
        <div className="container split media-split">
          <Reveal>
            <div>
              <p className="eyebrow">Why teams call us</p>
              <h2>A staffing partner that stays close to the work</h2>
              <p>
                We start with a briefing on the team, the setting, and the outcomes the hire must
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
          </Reveal>
          <Reveal delay={100}>
            <div className="media-frame">
              <img src={media.employersPartner} alt="Colleagues working through a shared problem" />
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container card-grid three">
          <Reveal>
            <article className="info-card media-card">
              <img src={media.industryHealth} alt="" />
              <div className="media-card-body">
                <h3>Healthcare staffing</h3>
                <p>We staff clinicians, coordinators, and operations talent who can work in regulated care settings.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="info-card media-card">
              <img src={media.industryManufacturing} alt="" />
              <div className="media-card-body">
                <h3>Manufacturing staffing</h3>
                <p>We staff production, quality, maintenance, and modernization programs with proven specialists.</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="info-card media-card">
              <img src={media.employersRegulated} alt="" />
              <div className="media-card-body">
                <h3>Finance staffing</h3>
                <p>We staff people who understand audit trails, controls, and careful change management.</p>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Hiring process</p>
              <h2>From briefing to start date</h2>
            </div>
          </div>
          <div className="card-grid four">
            {process.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <article className="step-card">
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
