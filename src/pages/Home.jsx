import { Link } from 'react-router-dom'
import CountUp from '../components/CountUp'
import HeroSlideshow from '../components/HeroSlideshow'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const heroSlides = [
  { src: media.heroHealth, alt: 'Clinician in a care setting, representing healthcare staffing', label: 'Healthcare' },
  { src: media.heroManufacturing, alt: 'Engineer working on a modern production floor', label: 'Manufacturing' },
  { src: media.heroFinance, alt: 'Finance professionals in a working session', label: 'Finance' },
  { src: media.heroLogistics, alt: 'Warehouse aisle with organized inventory', label: 'Logistics' },
  { src: media.heroTech, alt: 'Technology team collaborating at a workstation', label: 'Technology' },
  { src: media.heroEnergy, alt: 'Power lines at sunset across an open field', label: 'Energy' },
]

const clients = ['Harbor Health', 'Westbridge', 'Northline', 'Lumen Logistics', 'Aperture', 'Helio Cloud', 'Summit Federal']

const solutions = [
  {
    image: media.homeTalent,
    kicker: 'Specialist staffing',
    title: 'Place the person the role actually needs',
    text: 'We staff contract, contract-to-hire, and direct hire roles with people who can step into a live team, whether that team is clinical, plant, finance, or product.',
    to: '/employers',
    cta: 'Request staffing',
  },
  {
    image: media.homeSquad,
    kicker: 'Team staffing',
    title: 'Stand up a group that can deliver together',
    text: 'Keep ownership of the work while we staff specialists, analysts, and leads who can operate as one coordinated unit.',
    to: '/services',
    cta: 'View team staffing',
  },
  {
    image: media.homeProject,
    kicker: 'Project staffing',
    title: 'Cover a critical program with the right people',
    text: 'We staff hospital, plant, finance, and technology programs with people who understand both the work and the deadline.',
    to: '/contact',
    cta: 'Start a conversation',
  },
]

const steps = [
  { number: '01', title: 'Brief the role', text: 'We capture the work, outcomes, interview loop, and compensation range before outreach begins.' },
  { number: '02', title: 'Search the market', text: 'Our staffing team sources, screens, and confirms interest, location, and work authorization.' },
  { number: '03', title: 'Share a shortlist', text: 'You receive a small set of candidates with notes on fit, availability, and salary expectations.' },
  { number: '04', title: 'Close and start', text: 'We help with offer conversations and stay available through the first weeks of onboarding.' },
]

const industries = [
  { image: media.industryHealth, title: 'Healthcare staffing', text: 'We staff clinicians, care coordinators, health administrators, and specialists for hospitals and care networks.' },
  { image: media.industryManufacturing, title: 'Manufacturing staffing', text: 'We staff plant leaders, quality engineers, maintenance talent, and production specialists for modern facilities.' },
  { image: media.industryFinance, title: 'Finance staffing', text: 'We staff analysts, controllers, risk professionals, and operations talent for banks, insurers, and finance teams.' },
  { image: media.industryLogistics, title: 'Logistics staffing', text: 'We staff supply chain, warehouse, transportation, and planning professionals who keep goods moving.' },
  { image: media.industryTech, title: 'Technology staffing', text: 'We staff software, cloud, data, security, and product talent for teams that build and run digital systems.' },
  { image: media.industryEnergy, title: 'Energy staffing', text: 'We staff project, field, and operations professionals for utilities, renewables, and infrastructure programs.' },
]

const insights = [
  {
    image: media.insightBrief,
    kicker: 'Staffing briefs',
    title: 'How teams brief a search on a hard-to-fill role',
    text: 'A clear scope, interview loop, and compensation range shortens the search and improves candidate fit.',
  },
  {
    image: media.insightCareer,
    kicker: 'Careers',
    title: 'What hiring managers look for beyond a job title',
    text: 'Ownership, judgment, and the ability to explain tradeoffs matter as much as a list of tools or credentials.',
  },
  {
    image: media.insightContract,
    kicker: 'Work models',
    title: 'When contract staffing is the better first step',
    text: 'Short-term talent helps teams cover a peak, a leave, or a launch without locking in a permanent hire too early.',
  },
]

const quotes = [
  {
    quote: 'SKANOVA staffed two critical roles in three weeks. The candidates were prepared, and the process felt organized from the first call.',
    name: 'Maya Chen',
    role: 'VP of Operations, Harbor Health Systems',
  },
  {
    quote: 'I wanted a role where my experience would actually be used. My consultant was honest about fit and stayed with me through the offer.',
    name: 'Daniel Okonkwo',
    role: 'Supply Chain Analyst',
  },
  {
    quote: 'They understand both contract and full-time staffing. That flexibility helped us support a plant modernization without slowing production.',
    name: 'Priya Shah',
    role: 'COO, Westbridge Manufacturing',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero hero-photo">
        <HeroSlideshow slides={heroSlides} />
        <div className="container hero-copy">
          <p className="eyebrow">A staffing firm for employers and candidates</p>
          <h1>We staff the people every workplace needs to move forward.</h1>
          <p className="lead">
            SKANOVA is a staffing firm. We staff healthcare, manufacturing, finance, technology,
            logistics, and energy teams, and we help people find contract and full-time work that
            matches their craft.
          </p>
          <div className="hero-actions">
            <Link to="/employers" className="btn btn-primary">
              Request staffing
            </Link>
            <Link to="/candidates" className="btn btn-secondary">
              Find work
            </Link>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>
                <CountUp end={1800} suffix="+" />
              </dt>
              <dd>Placements across contract and full-time search</dd>
            </div>
            <div>
              <dt>
                <CountUp end={18} />
              </dt>
              <dd>Average days to a first shortlist</dd>
            </div>
            <div>
              <dt>
                <CountUp end={42} />
              </dt>
              <dd>Markets served, including remote teams</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="logo-strip">
        <div className="container">
          <p>Trusted by organizations that use SKANOVA to staff healthcare, manufacturing, finance, logistics, and technology teams</p>
          <div className="client-row">
            {clients.map((name, index) => (
              <span key={name} style={{ animationDelay: `${index * 70}ms` }}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="path-band">
        <div className="container path-grid">
          <Reveal>
            <article className="path-card path-card-media">
              <img src={media.homeCandidate} alt="Professional ready for a new role" />
              <div>
                <p className="eyebrow">Find Work</p>
                <h2>Build your next chapter in the work you do best</h2>
                <p>
                  Explore candidate support for contract and direct hire roles, or ask a consultant
                  to represent you in a confidential search.
                </p>
                <Link to="/candidates" className="btn btn-primary">
                  Explore candidate support
                </Link>
              </div>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="path-card path-card-dark path-card-media">
              <img src={media.homeEmployer} alt="Hiring managers reviewing a successful search" />
              <div>
                <p className="eyebrow">Solutions</p>
                <h2>Staff the team behind the work</h2>
                <p>
                  Share the role, the setting, and the timeline. We return screened talent for
                  hospitals, plants, finance teams, and growing companies.
                </p>
                <Link to="/services" className="btn btn-secondary">
                  View staffing solutions
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Spectrum of solutions</p>
                <h2>Staffing support for every stage of hiring</h2>
              </div>
            </div>
          </Reveal>
          <div className="solution-grid">
            {solutions.map((item, index) => (
              <Reveal key={item.kicker} delay={index * 60}>
                <article className="solution-card media-card">
                  <img src={item.image} alt="" />
                  <div className="media-card-body">
                    <p className="eyebrow">{item.kicker}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <Link to={item.to} className="text-link">
                      {item.cta} →
                    </Link>
                  </div>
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
              <img src={media.homeWhy} alt="Team in a planning workshop" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <p className="eyebrow">Why organizations staff with us</p>
              <h2>A staffing partner that understands how real workplaces operate</h2>
              <p>
                SKANOVA helps clients, candidates, and consultants find meaningful work. Each search
                starts with the setting, the outcomes, and the people who will sit beside the hire.
              </p>
              <div className="proof-grid">
                <article className="proof-card">
                  <CountUp end={1800} suffix="+" />
                  <span>Placements across contract and full-time search</span>
                </article>
                <article className="proof-card">
                  <CountUp end={18} />
                  <span>Average days to a first shortlist</span>
                </article>
                <article className="proof-card">
                  <CountUp end={42} />
                  <span>Markets served, including remote teams</span>
                </article>
                <article className="proof-card">
                  <CountUp end={92} suffix="%" />
                  <span>Offer acceptance on submitted finalists</span>
                </article>
              </div>
              <Link to="/about" className="btn btn-primary">
                About SKANOVA
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">How we work</p>
                <h2>A clear staffing process for every kind of role</h2>
              </div>
            </div>
          </Reveal>
          <div className="card-grid four">
            {steps.map((step, index) => (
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

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Industries we staff</p>
                <h2>Staffing coverage across the workplaces that keep the economy moving</h2>
              </div>
            </div>
          </Reveal>
          <div className="card-grid three">
            {industries.map((item, index) => (
              <Reveal key={item.title} delay={index * 40}>
                <article className="info-card media-card">
                  <img src={item.image} alt="" />
                  <div className="media-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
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
                <p className="eyebrow">Insights</p>
                <h2>Notes for hiring teams and professionals</h2>
              </div>
            </div>
          </Reveal>
          <div className="card-grid three">
            {insights.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <article className="insight-card media-card">
                  <img src={item.image} alt="" />
                  <div className="media-card-body">
                    <p className="eyebrow">{item.kicker}</p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <Link to="/about" className="text-link">
                      Learn more →
                    </Link>
                  </div>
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
                <p className="eyebrow">Client and candidate stories</p>
                <h2>The work feels different when the match is right</h2>
              </div>
            </div>
          </Reveal>
          <div className="card-grid three">
            {quotes.map((item, index) => (
              <Reveal key={item.name} delay={index * 50}>
                <blockquote className="quote-card">
                  <p>“{item.quote}”</p>
                  <footer>
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band cta-photo">
        <img className="cta-photo-bg" src={media.homeCta} alt="" />
        <div className="container cta-inner">
          <div>
            <h2>Ready to staff a role or make your next move?</h2>
            <p>
              Talk with a SKANOVA specialist about contract staffing, a confidential career search,
              or the open roles on our jobs page.
            </p>
          </div>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Contact our team
            </Link>
            <Link to="/jobs" className="btn btn-secondary">
              View open roles
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
