import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { getJobById } from '../data/jobs'
import { media } from '../data/media'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  linkedin: '',
  authorization: 'Authorized to work in the role location',
  resumeLink: '',
  note: '',
}

export default function Apply() {
  const { id } = useParams()
  const job = getJobById(id)
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  if (!job) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1>This role is no longer open</h1>
          <Link to="/jobs" className="btn btn-primary">
            Browse current jobs
          </Link>
        </div>
      </section>
    )
  }

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const applications = JSON.parse(localStorage.getItem('skanova-applications') || '[]')
    applications.push({
      ...form,
      jobId: job.id,
      jobTitle: job.title,
      submittedAt: new Date().toISOString(),
    })
    localStorage.setItem('skanova-applications', JSON.stringify(applications))
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Application"
        title={`Apply for ${job.title}`}
        text={`${job.company} · ${job.location} · ${job.workMode}. A SKANOVA specialist will review your details and follow up within two business days.`}
        image={media.applyHero}
      />
      <section className="section">
        <div className="container form-wrap">
          <Reveal>
          {submitted ? (
            <div className="success-card">
              <h2>Application received</h2>
              <p>
                Thank you, {form.name}. We saved your application for {job.title} and will contact you at {form.email}.
              </p>
              <Link to="/jobs" className="btn btn-primary">
                Browse more jobs
              </Link>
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
                <input name="phone" value={form.phone} onChange={update} required />
              </label>
              <label>
                LinkedIn or portfolio
                <input name="linkedin" value={form.linkedin} onChange={update} />
              </label>
              <label>
                Work authorization
                <select name="authorization" value={form.authorization} onChange={update}>
                  <option>Authorized to work in the role location</option>
                  <option>Need visa sponsorship</option>
                  <option>Open to relocation</option>
                </select>
              </label>
              <label>
                Resume link
                <input
                  name="resumeLink"
                  value={form.resumeLink}
                  onChange={update}
                  placeholder="Google Drive, Dropbox, or portfolio URL"
                  required
                />
              </label>
              <label>
                Note to the hiring team
                <textarea name="note" rows="5" value={form.note} onChange={update} />
              </label>
              <button type="submit" className="btn btn-primary">
                Submit application
              </button>
            </form>
          )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
