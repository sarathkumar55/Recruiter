import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import JobCard from '../components/JobCard'
import { getFeaturedJobs } from '../data/jobs'

const specialties = [
  { icon: 'SE', title: 'Software Engineering', text: 'Frontend, backend, full-stack, and mobile engineers for product and platform teams.' },
  { icon: 'CD', title: 'Cloud & DevOps', text: 'Architects, SREs, and platform engineers who keep production systems reliable and secure.' },
  { icon: 'DA', title: 'Data & AI', text: 'Data engineers, analysts, and machine learning talent for decision-ready platforms.' },
  { icon: 'CY', title: 'Cybersecurity', text: 'SOC analysts, security engineers, and GRC specialists for regulated industries.' },
  { icon: 'EA', title: 'Enterprise Apps', text: 'Salesforce, SAP, ServiceNow, and ERP professionals who modernize operations.' },
  { icon: 'IT', title: 'IT Leadership', text: 'Project managers, delivery leads, and technology managers for complex programs.' },
]

const steps = [
  { number: '01', title: 'Share the need', text: 'Tell us the role, stack, location, and timeline. We map the talent market before we search.' },
  { number: '02', title: 'Meet vetted talent', text: 'We screen for skills, communication, and work authorization, then send a short list.' },
  { number: '03', title: 'Interview with confidence', text: 'We coordinate schedules, prep candidates, and keep hiring managers informed.' },
  { number: '04', title: 'Hire and support', text: 'We help with offers, onboarding, and follow-up so placements stay successful.' },
]

const industries = [
  { title: 'Finance & fintech', text: 'Payments, banking, and insurance teams that need secure, audit-ready engineering.' },
  { title: 'Healthcare', text: 'Clinical platforms, health plans, and hospital IT groups with compliance in mind.' },
  { title: 'Retail & logistics', text: 'Commerce, warehouse, and supply-chain systems that cannot afford downtime.' },
  { title: 'Software & cloud', text: 'Product companies hiring builders who can ship, document, and scale.' },
]

const quotes = [
  {
    quote: 'IT Recruiter filled two senior cloud roles in three weeks. The candidates were prepared, and the process felt organized from the first call.',
    name: 'Maya Chen',
    role: 'VP of Engineering, Harbor Health Systems',
  },
  {
    quote: 'I wanted a remote data role with a serious product team. My recruiter was honest about fit and stayed with me through the offer.',
    name: 'Daniel Okonkwo',
    role: 'Senior Data Engineer',
  },
  {
    quote: 'They understand both contract and full-time hiring. That flexibility helped us staff a modernization program without slowing delivery.',
    name: 'Priya Shah',
    role: 'CIO, Westbridge Manufacturing',
  },
]

const faqs = [
  {
    q: 'Do you work with both employers and candidates?',
    a: 'Yes. Hiring teams use us for search and staffing. Technologists use us to find full-time, contract, and contract-to-hire IT roles.',
  },
  {
    q: 'Which locations do you cover?',
    a: 'We recruit across major tech hubs, including New York, Austin, Chicago, Dallas, Seattle, and remote roles.',
  },
  {
    q: 'How quickly can you send a shortlist?',
    a: 'Most searches produce a first shortlist in about 18 days, depending on seniority, location, and how specialized the stack is.',
  },
  {
    q: 'Can candidates stay confidential?',
    a: 'Yes. If you are currently employed, we only submit your profile to roles you approve.',
  },
]

export default function Home() {
  const featured = getFeaturedJobs()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    const next = query.trim()
    navigate(next ? `/jobs?q=${encodeURIComponent(next)}` : '/jobs')
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">IT recruiting, done with care</p>
            <h1>Hire exceptional tech talent. Find work that matches your craft.</h1>
            <p className="lead">
              IT Recruiter connects companies with engineers, cloud specialists, data
              professionals, and IT leaders. Search live openings or partner with us to build
              your next team.
            </p>
            <form className="hero-search" onSubmit={handleSearch}>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search jobs by title, skill, or city"
                aria-label="Search jobs"
              />
              <button type="submit" className="btn btn-primary">
                Search jobs
              </button>
            </form>
            <div className="hero-actions">
              <Link to="/jobs" className="btn btn-primary">
                Explore open jobs
              </Link>
              <Link to="/employers" className="btn btn-secondary">
                Hire with us
              </Link>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>1,800+</dt>
                <dd>IT placements</dd>
              </div>
              <div>
                <dt>42</dt>
                <dd>Markets served</dd>
              </div>
              <div>
                <dt>18 days</dt>
                <dd>Average time to shortlist</dd>
              </div>
            </dl>
          </div>
          <aside className="hero-panel">
            <p className="panel-kicker">This week’s focus roles</p>
            <ul>
              {featured.slice(0, 4).map((job) => (
                <li key={job.id}>
                  <Link to={`/jobs/${job.id}`}>
                    <strong>{job.title}</strong>
                    <span>
                      {job.location} · {job.workMode}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/jobs" className="text-link">
              See all openings
            </Link>
          </aside>
        </div>
      </section>

      <section className="logo-strip">
        <div className="container">
          <p>Trusted by hiring teams in finance, healthcare, retail, and software</p>
          <div className="logo-row">
            <span>Northline</span>
            <span>Harbor Health</span>
            <span>BrightCart</span>
            <span>Aperture</span>
            <span>Helio Cloud</span>
            <span>Redwood Banking</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Two ways to work with us</p>
              <h2>Built for hiring teams and IT professionals</h2>
            </div>
          </div>
          <div className="audience-grid">
            <article className="audience-card">
              <span className="kicker">For employers</span>
              <h3>Fill critical IT roles without slowing delivery</h3>
              <p>
                Share the stack, seniority, and timeline. We return a short list of screened
                candidates for full-time, contract, or contract-to-hire needs.
              </p>
              <Link to="/employers" className="btn btn-primary">
                Request talent
              </Link>
            </article>
            <article className="audience-card">
              <span className="kicker">For candidates</span>
              <h3>Find a tech role that fits your experience</h3>
              <p>
                Browse current openings, apply in minutes, or ask a recruiter to represent you
                in a confidential search.
              </p>
              <Link to="/candidates" className="btn btn-ghost">
                Candidate support
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Featured openings</p>
              <h2>IT jobs hiring now</h2>
            </div>
            <Link to="/jobs" className="btn btn-ghost">
              View all jobs
            </Link>
          </div>
          <div className="job-grid">
            {featured.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Specialties</p>
              <h2>Recruiting built around technology, not keywords</h2>
            </div>
          </div>
          <div className="card-grid three">
            {specialties.map((item) => (
              <article key={item.title} className="info-card">
                <div className="icon-badge">{item.icon}</div>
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
              <p className="eyebrow">How we work</p>
              <h2>A clear path from search to start date</h2>
            </div>
          </div>
          <div className="card-grid four">
            {steps.map((step) => (
              <article key={step.number} className="step-card">
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Industries</p>
              <h2>Hiring support where the work is specific</h2>
            </div>
          </div>
          <div className="card-grid four">
            {industries.map((item) => (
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
              <p className="eyebrow">Client and candidate stories</p>
              <h2>People remember how hiring felt</h2>
            </div>
          </div>
          <div className="card-grid three">
            {quotes.map((item) => (
              <blockquote key={item.name} className="quote-card">
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>Questions we hear every week</h2>
            </div>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.q} className="faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Ready to hire or make your next move?</h2>
            <p>
              Talk with an IT Recruiter specialist about open roles, contract staffing, or a confidential
              career search.
            </p>
          </div>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Contact our team
            </Link>
            <Link to="/candidates" className="btn btn-secondary">
              Candidate resources
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
