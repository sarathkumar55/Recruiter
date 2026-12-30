import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const values = [
  {
    title: 'Clarity before outreach',
    text: 'We explain the role, the workplace, the process, and the compensation range so nobody spends a week on a mismatch.',
  },
  {
    title: 'Staffing fluency',
    text: 'Our consultants know how clinical floors, plant operations, finance teams, warehouses, and product groups actually hire and onboard.',
  },
  {
    title: 'Respect for time',
    text: 'Candidates hear back. Hiring managers receive shortlists, not inboxes full of loosely related resumes.',
  },
  {
    title: 'Long-term fit',
    text: 'A placement is successful when the person is still growing in the role a year later, not only on the first day.',
  },
]

const audiences = [
  {
    title: 'For employers',
    text: 'We staff contract, contract-to-hire, and direct hire roles when a team is stretched, a program cannot wait, or a specialist search has stalled. You get a named consultant, a screened shortlist, and support through the start date.',
  },
  {
    title: 'For candidates',
    text: 'We represent professionals who want work that uses their experience well. The search stays confidential, the roles are specific, and we only submit a profile when you approve the opportunity.',
  },
]

const coverage = [
  { title: 'Healthcare staffing', text: 'Clinicians, care coordinators, administrators, and specialists for hospitals, clinics, and health plans.' },
  { title: 'Manufacturing staffing', text: 'Supervisors, quality engineers, maintenance talent, and production leaders for plants that cannot pause.' },
  { title: 'Finance staffing', text: 'Analysts, controllers, risk professionals, and operations talent for banks, insurers, and finance teams.' },
  { title: 'Technology staffing', text: 'Software, cloud, data, security, and product professionals for teams that build and run digital systems.' },
  { title: 'Logistics staffing', text: 'Supply chain, warehouse, transportation, and planning talent who keep goods and schedules moving.' },
  { title: 'Energy staffing', text: 'Project, field, and operations professionals for utilities, renewables, and infrastructure programs.' },
]

const timeline = [
  { year: '2016', text: 'SKANOVA opened as a specialist staffing firm for organizations that needed more than a resume pile.' },
  { year: '2019', text: 'We added contract staffing and expanded coverage to Austin, Chicago, and remote teams.' },
  { year: '2022', text: 'We built dedicated staffing practices so healthcare, manufacturing, finance, and technology searches each had people who knew the work.' },
  { year: '2026', text: 'Today we staff employers and support candidates across 42 markets, with the same standard on every search.' },
]

const promises = [
  'A named consultant from briefing through start date',
  'Screening that checks skill, setting, availability, and work authorization',
  'Honest market guidance on compensation and timing',
  'Support for both employers and candidates after the offer',
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About SKANOVA"
        title="A staffing firm for organizations that need the right people in the right work"
        text="SKANOVA staffs the roles that keep workplaces moving. We help employers hire with care, and we help professionals find contract and full-time work that matches their craft."
        image={media.aboutHero}
      >
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary">
            Talk to our team
          </Link>
          <Link to="/jobs" className="btn btn-secondary">
            See open jobs
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split media-split">
          <Reveal>
            <div className="media-frame">
              <img src={media.aboutStory} alt="Consultants and candidates talking through a search" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="eyebrow">Our story</p>
              <h2>Staffing works when the search respects the work</h2>
              <p>
                SKANOVA started with a simple observation: staffing fails when every role is treated
                like a keyword match. A charge nurse covering a night shift, a plant supervisor
                holding a production line, and a finance analyst closing the month do not share the
                same market, interview loop, or compensation band. Each search needs people who
                understand the setting, not only the job title.
              </p>
              <p>
                We are a staffing firm. That means we sit between employers who need reliable people
                and professionals who want work that fits. We staff healthcare, manufacturing,
                finance, technology, logistics, energy, and other industries, and we stay involved
                after the start date because a good placement is measured in months, not in a signed
                offer.
              </p>
              <div className="stat-panel">
                <div>
                  <strong>2016</strong>
                  <span>Founded as a staffing firm</span>
                </div>
                <div>
                  <strong>36</strong>
                  <span>Consultants and sourcers</span>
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
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Who we serve</p>
                <h2>One staffing partner for hiring teams and professionals</h2>
              </div>
            </div>
          </Reveal>
          <div className="card-grid two">
            {audiences.map((item, index) => (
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

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">What clients and candidates can expect</p>
                <h2>A staffing partnership with a clear standard</h2>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div>
              <p>
                Employers come to us when a role is hard to fill, a team is stretched, or a program
                cannot wait. Candidates come to us when they want a search that is confidential,
                specific, and honest about fit. In both cases, we keep the process human and
                accountable.
              </p>
              <ul className="check-list">
                {promises.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="card-grid four about-values">
            {values.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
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
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Where we staff</p>
                <h2>We staff the industries that keep organizations running</h2>
              </div>
            </div>
          </Reveal>
          <div className="card-grid three">
            {coverage.map((item, index) => (
              <Reveal key={item.title} delay={index * 40}>
                <article className="info-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split media-split">
          <Reveal>
            <div>
              <p className="eyebrow">Milestones</p>
              <h2>How the staffing firm grew</h2>
              <p>
                We stayed focused on specialist staffing instead of becoming a generalist agency.
                That focus is why hiring managers call us when a role is hard to fill, and why
                candidates trust us with the next step in their career.
              </p>
              <div className="timeline">
                {timeline.map((item) => (
                  <article key={item.year}>
                    <strong>{item.year}</strong>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="media-frame">
              <img src={media.aboutGrowth} alt="Modern office meeting space" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cta-band cta-photo">
        <img className="cta-photo-bg" src={media.aboutCta} alt="" />
        <div className="container cta-inner">
          <div>
            <h2>Want a staffing partner that knows your industry?</h2>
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
