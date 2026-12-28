import { useState } from 'react'
import PageHero from '../components/PageHero'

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
  { city: 'Austin', detail: 'Recruiting desk for Texas and remote roles', note: 'Cloud, data, and product hiring' },
  { city: 'Chicago', detail: 'Coverage for Midwest enterprise and healthcare IT', note: 'Contract and full-time search' },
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
    const messages = JSON.parse(localStorage.getItem('it-recruiter-messages') || '[]')
    messages.push({ ...form, submittedAt: new Date().toISOString() })
    localStorage.setItem('it-recruiter-messages', JSON.stringify(messages))
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk with an IT Recruiter specialist"
        text="Hiring managers, candidates, and partners can reach us by form, email, or phone. We reply during business hours, Monday through Friday."
      />
      <section className="section">
        <div className="container contact-grid">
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
                <a href="mailto:hello@itrecruiter.com">hello@itrecruiter.com</a>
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
                  <option>Contract staffing</option>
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
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Offices</p>
              <h2>Where our recruiters work</h2>
            </div>
          </div>
          <div className="office-grid">
            {offices.map((office) => (
              <article key={office.city} className="office-card">
                <h3>{office.city}</h3>
                <p>{office.detail}</p>
                <p className="muted">{office.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
