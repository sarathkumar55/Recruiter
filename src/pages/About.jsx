import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const values = [
  { title: 'Clarity first', text: 'We explain the role, the process, and the compensation range so nobody wastes a week on a mismatch.' },
  { title: 'Technical fluency', text: 'Our recruiters speak the language of stacks, delivery, and hiring bars used by engineering teams.' },
  { title: 'Respect for time', text: 'Candidates hear back. Hiring managers get shortlists, not inboxes full of loosely related resumes.' },
  { title: 'Long-term fit', text: 'A placement is successful when the person is still growing in the role a year later.' },
]

const timeline = [
  { year: '2016', text: 'IT Recruiter opened with a focus on software and infrastructure hiring.' },
  { year: '2019', text: 'Added contract staffing and expanded coverage to Austin, Chicago, and remote teams.' },
  { year: '2022', text: 'Built dedicated practices for healthcare, fintech, and cloud modernization programs.' },
  { year: '2026', text: 'Supporting employers and candidates across 42 markets with full-time and contract IT search.' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About IT Recruiter"
        title="A specialist recruiting firm for technology teams"
        text="We help companies hire IT talent and help technologists find work that uses their skills well. Our practice covers full-time search, contract staffing, and contract-to-hire."
      >
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary">
            Talk to a recruiter
          </Link>
          <Link to="/jobs" className="btn btn-secondary">
            See open jobs
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Built for the tech hiring market</h2>
            <p>
              IT Recruiter started with a simple observation: technology hiring fails when
              recruiters treat every role like a keyword search. A senior React engineer in New
              York, a healthcare cloud architect in Chicago, and a remote data engineer do not
              share the same market, interview loop, or compensation band.
            </p>
            <p>
              Today our team supports employers in finance, healthcare, retail, logistics,
              education, and software. Candidates work with us for confidential searches, first
              roles after relocation, and the next step after a contract assignment.
            </p>
          </div>
          <div className="stat-panel">
            <div>
              <strong>2016</strong>
              <span>Founded</span>
            </div>
            <div>
              <strong>36</strong>
              <span>Recruiters and sourcers</span>
            </div>
            <div>
              <strong>92%</strong>
              <span>Offer acceptance on submitted finalists</span>
            </div>
            <div>
              <strong>4.8/5</strong>
              <span>Average candidate experience score</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we stand for</p>
              <h2>A recruiting standard we can explain</h2>
            </div>
          </div>
          <div className="card-grid four">
            {values.map((item) => (
              <article key={item.title} className="info-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Milestones</p>
            <h2>How the firm grew</h2>
            <p>
              We stayed focused on IT hiring instead of becoming a generalist agency. That focus
              is why hiring managers call us when a role is hard to fill.
            </p>
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <article key={item.year}>
                <strong>{item.year}</strong>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Want to work with a recruiter who knows IT?</h2>
            <p>Share a role, a resume, or a question. We will point you to the right next step.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Start a conversation
          </Link>
        </div>
      </section>
    </>
  )
}
