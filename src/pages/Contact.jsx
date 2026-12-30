import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  inquiry: 'Hiring talent',
  message: '',
}

const offices = [
  { city: 'New York', detail: '120 Broadway, New York, NY 10271', note: 'Headquarters and client meetings' },
  { city: 'Austin', detail: 'Texas office for remote and on-site roles', note: 'Healthcare, technology, and operations staffing' },
  { city: 'Chicago', detail: 'Staffing coverage for Midwest healthcare, manufacturing, and finance', note: 'Contract and full-time search' },
]

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [sent, setSent] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const messages = JSON.parse(localStorage.getItem('skanova-messages') || '[]')
    messages.push({ ...form, submittedAt: new Date().toISOString() })
    localStorage.setItem('skanova-messages', JSON.stringify(messages))
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk with a SKANOVA specialist"
        text="Hiring managers, candidates, and partners can reach us by form, email, or phone. We reply during business hours, Monday through Friday."
        image={media.contactHero}
      />
      <section className="section">
        <div className="container contact-grid">
          <Reveal>
          <div>
            <p className="eyebrow">Reach the team</p>
            <h2>Tell us what you need</h2>
            <p>
              Use the form for role briefs, candidate introductions, and partnership questions.
              For urgent staffing needs, call our main line.
            </p>
            <ul className="contact-list">
              <li>
                <strong>Email</strong>
                <a href="mailto:hello@skanova.com">hello@skanova.com</a>
              </li>
              <li>
                <strong>Phone</strong>
                <a href="tel:+18005550148">+1 (800) 555-0148</a>
              </li>
              <li>
                <strong>Hours</strong>
                <span>Monday–Friday, 8:00 AM–6:00 PM</span>
              </li>
            </ul>
          </div>
          </Reveal>
          <Reveal delay={80}>
          {sent ? (
            <div className="success-card">
              <h2>Message sent</h2>
              <p>
                Thank you, {form.name}. We received your note and will follow up at {form.email}.
              </p>
            </div>
          ) : (
            <form className="stack-form" onSubmit={handleSubmit}>
              <label>
                Full name
                <input name="name" value={form.name} onChange={update} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={form.email} onChange={update} required />
              </label>
              <label>
                Phone
                <input name="phone" value={form.phone} onChange={update} />
              </label>
              <label>
                Company
                <input name="company" value={form.company} onChange={update} />
              </label>
              <label>
                I am contacting you about
                <select name="inquiry" value={form.inquiry} onChange={update}>
                  <option>Hiring talent</option>
                  <option>Finding a job</option>
                  <option>Contract roles</option>
                  <option>Partnership</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows="5" value={form.message} onChange={update} required />
              </label>
              <button type="submit" className="btn btn-primary">
                Send message
              </button>
            </form>
          )}
          </Reveal>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <Reveal>
          <div className="media-frame contact-banner">
            <img src={media.contactOffice} alt="Office for client and candidate meetings" />
          </div>
          </Reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">Offices</p>
              <h2>Where our team works</h2>
            </div>
          </div>
          <div className="office-grid">
            {offices.map((office, index) => (
              <Reveal key={office.city} delay={index * 50}>
              <article className="office-card">
                <h3>{office.city}</h3>
                <p>{office.detail}</p>
                <p className="muted">{office.note}</p>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
