import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const expertise = [
  { title: 'Healthcare staffing', text: 'Clinical, care coordination, administration, and health operations roles across contract and direct hire.' },
  { title: 'Manufacturing and logistics staffing', text: 'Plant, quality, maintenance, warehouse, and supply chain roles for teams that keep production moving.' },
  { title: 'Finance and technology staffing', text: 'Analysts, operations talent, and technology professionals for banks, insurers, and product companies.' },
  { title: 'Confidential search', text: 'If you are currently employed, we only submit your profile to roles you approve.' },
]

const tips = [
  { title: 'Lead with outcomes', text: 'Show the patients you supported, the lines you improved, the reports you closed, or the products you shipped.' },
  { title: 'Name the setting clearly', text: 'List the environments, tools, licenses, and systems you have used in real work, not only in coursework.' },
  { title: 'Be specific about location', text: 'Tell us if you want remote, hybrid, or on-site work, and which cities you will consider.' },
  { title: 'Prepare for practical interviews', text: 'Good interviews often include a conversation about judgment and tradeoffs, not only trivia.' },
]

const journey = [
  { number: '01', title: 'Share your goals', text: 'Send a resume and the kind of role, location, and compensation you want.' },
  { number: '02', title: 'Review the fit', text: 'A consultant discusses your background and only presents roles you approve.' },
  { number: '03', title: 'Interview with prep', text: 'We coordinate schedules and help you prepare for hiring-manager conversations.' },
  { number: '04', title: 'Offer and start', text: 'We support offer review, notice periods, and the first weeks of a new role or contract.' },
]

export default function Candidates() {
  return (
    <>
      <PageHero
        eyebrow="Find Work"
        title="Helping you find tomorrow’s opportunities, today"
        text="Partner with a staffing consultant. We staff careers in healthcare, manufacturing, finance, technology, and more. Browse openings, or ask us to represent you in a confidential search."
        image={media.candidatesHero}
      >
        <div className="hero-actions">
          <Link to="/jobs" className="btn btn-primary">
            Search jobs
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Submit your resume
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Areas of expertise</p>
              <h2>Find the right match for your skills and goals</h2>
            </div>
          </div>
          <div className="card-grid four">
            {expertise.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="info-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container split media-split">
          <Reveal>
            <div className="media-frame">
              <img src={media.candidatesSupport} alt="Candidate preparing for an interview" />
            </div>
          </Reveal>
          <Reveal delay={100}>
          <div>
            <p className="eyebrow">Candidate support</p>
            <h2>How we support your search</h2>
            <p>
              Share your resume and the kind of work you want. A SKANOVA specialist will review your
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
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container card-grid four">
            {tips.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <article className="info-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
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
            {journey.map((step, index) => (
              <Reveal key={step.number} delay={index * 50}>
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
