import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const solutions = [
  {
    image: media.servicesTalent,
    kicker: 'Talent Solutions',
    title: 'Contract, contract-to-hire, and direct hire',
    text: 'Whether you need one specialist for a short-term vacancy or a permanent hire, we connect you with screened professionals.',
  },
  {
    image: media.servicesTeam,
    kicker: 'Team Solutions',
    title: 'A dedicated group for a valued initiative',
    text: 'Take charge of the program while we provide specialists, analysts, and delivery support who can work as a coordinated team.',
  },
  {
    image: media.servicesProject,
    kicker: 'Project Solutions',
    title: 'Specialists who help you execute',
    text: 'Support hospital, plant, finance, and technology programs with people who understand both the work and the deadline.',
  },
]

const services = [
  { icon: 'DH', title: 'Direct hire search', text: 'Retained and contingency search for full-time specialists, managers, and leaders. We manage sourcing, screening, and offer support.', best: 'Best for permanent team growth' },
  { icon: 'CS', title: 'Contract roles', text: 'Specialists for projects, leave coverage, and peak periods. Weekly timesheets and a dedicated account contact.', best: 'Best for defined project work' },
  { icon: 'CH', title: 'Contract-to-hire', text: 'Evaluate fit on the job before converting. Useful when a team needs speed and a longer look at collaboration.', best: 'Best when both sides want a trial period' },
  { icon: 'EX', title: 'Leadership hiring', text: 'Search for managers, directors, and program leaders who can operate in complex organizations.', best: 'Best for manager and director roles' },
  { icon: 'TM', title: 'Talent mapping', text: 'Market snapshots covering compensation, competitor hiring, and candidate availability in a city or remote talent pool.', best: 'Best before opening a hard-to-fill role' },
  { icon: 'IS', title: 'Interview support', text: 'Scorecards, candidate prep, and debrief facilitation so hiring teams make consistent decisions.', best: 'Best for teams tightening their process' },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Staffing models that match how organizations actually work"
        text="Whether you need one specialist next month or a bench of contractors this quarter, we tailor the staffing search to the work, the timeline, and the employment type."
        image={media.servicesHero}
      >
        <div className="hero-actions">
          <Link to="/contact" className="btn btn-primary">
            Request talent
          </Link>
          <Link to="/employers" className="btn btn-secondary">
            Hire with us
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">How we help</p>
              <h2>A spectrum of staffing solutions for growing organizations</h2>
            </div>
          </div>
          <div className="solution-grid">
            {solutions.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 80}>
                <article className="solution-card media-card">
                  <img src={item.image} alt="" />
                  <div className="media-card-body">
                    <p className="eyebrow">{item.kicker}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container card-grid three">
          {services.map((item, index) => (
            <Reveal key={item.title} delay={index * 50}>
              <article className="info-card">
                <div className="icon-badge">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="text-link">{item.best}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container split media-split">
          <Reveal>
            <div className="media-frame">
              <img src={media.industryManufacturing} alt="Specialist working on a manufacturing floor" />
            </div>
          </Reveal>
          <Reveal delay={100}>
          <div>
            <p className="eyebrow">Industries</p>
            <h2>Industries we staff</h2>
            <p>
              Staffing looks different in a hospital network than it does on a plant floor or in a
              finance team. We keep dedicated coverage for the sectors where safety, uptime, and
              customer trust shape the role.
            </p>
            <ul className="check-list">
              <li>Healthcare staffing for hospitals and health plans</li>
              <li>Manufacturing staffing for plants and industrial operations</li>
              <li>Finance staffing for banks, insurers, and finance teams</li>
              <li>Logistics, retail, and supply chain staffing</li>
              <li>Technology, energy, and public-sector staffing</li>
            </ul>
            <div className="info-card">
              <h3>Need a custom search?</h3>
              <p>
                Tell us the role, seniority, location, and whether the work is full-time or
                contract. We will confirm market feasibility before we launch.
              </p>
              <Link to="/contact" className="btn btn-primary">
                Request a consultation
              </Link>
              <Link to="/payments" className="btn btn-ghost">
                Open payment checkout
              </Link>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
