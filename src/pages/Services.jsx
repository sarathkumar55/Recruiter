import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const services = [
  { icon: 'DH', title: 'Direct hire search', text: 'Retained and contingency search for full-time engineers, architects, and IT leaders. We manage sourcing, screening, and offer support.', best: 'Best for permanent team growth' },
  { icon: 'CS', title: 'Contract staffing', text: 'Specialists for projects, leave coverage, and peak delivery periods. Weekly timesheets and a dedicated account contact.', best: 'Best for defined project work' },
  { icon: 'CH', title: 'Contract-to-hire', text: 'Evaluate fit on the job before converting. Useful when a team needs speed and a longer look at collaboration.', best: 'Best when both sides want a trial period' },
  { icon: 'EX', title: 'Leadership hiring', text: 'Search for engineering managers, directors, and IT program leaders who can operate in enterprise environments.', best: 'Best for manager and director roles' },
  { icon: 'TM', title: 'Talent mapping', text: 'Market snapshots covering compensation, competitor hiring, and candidate availability in a city or remote talent pool.', best: 'Best before opening a hard-to-fill role' },
  { icon: 'IS', title: 'Interview support', text: 'Scorecards, candidate prep, and debrief facilitation so hiring teams make consistent decisions.', best: 'Best for teams tightening their process' },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Staffing models that match how tech teams actually hire"
        text="Whether you need one specialist next month or a bench of contractors this quarter, we tailor the search to the work, the timeline, and the employment type."
      />
      <section className="section">
        <div className="container card-grid three">
          {services.map((item) => (
            <article key={item.title} className="info-card">
              <div className="icon-badge">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="text-link">{item.best}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-alt">
        <div className="container split">
          <div>
            <p className="eyebrow">Industries</p>
            <h2>Industries we know well</h2>
            <p>
              Technology hiring looks different in a hospital network than it does in a payments
              startup. We keep dedicated coverage for the sectors where compliance, uptime, and
              customer trust shape the role.
            </p>
            <ul className="check-list">
              <li>Financial services and fintech</li>
              <li>Healthcare and health plans</li>
              <li>Retail, logistics, and manufacturing</li>
              <li>SaaS, cloud, and product companies</li>
              <li>Education and public-sector technology</li>
            </ul>
          </div>
          <div className="info-card">
            <h3>Need a custom search?</h3>
            <p>
              Tell us the stack, seniority, location, and whether the role is full-time or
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
      </section>
    </>
  )
}
