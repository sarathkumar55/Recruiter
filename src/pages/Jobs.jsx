import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import JobCard from '../components/JobCard'
import Reveal from '../components/Reveal'
import { industries, jobs, jobTypes, workModes } from '../data/jobs'
import { media } from '../data/media'

export default function Jobs() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [industry, setIndustry] = useState('All')
  const [workMode, setWorkMode] = useState('All')
  const [type, setType] = useState('All')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return jobs.filter((job) => {
      const matchesQuery =
        !needle ||
        [job.title, job.company, job.location, job.category, job.industry, ...job.skills]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      const matchesIndustry = industry === 'All' || job.industry === industry
      const matchesMode = workMode === 'All' || job.workMode === workMode
      const matchesType = type === 'All' || job.type === type
      return matchesQuery && matchesIndustry && matchesMode && matchesType
    })
  }, [query, industry, workMode, type])

  return (
    <>
      <PageHero
        eyebrow="Find Work"
        title="Search open roles"
        text="Browse contract, contract-to-hire, and direct hire roles. We staff healthcare, manufacturing, finance, technology, logistics, and more."
        image={media.jobsHero}
      />
      <section className="section">
        <div className="container">
          <form className="filters" onSubmit={(event) => event.preventDefault()}>
            <label>
              Search
              <input
                type="search"
                placeholder="Title, skill, city, or company"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <label>
              Industry
              <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
                {industries.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Work mode
              <select value={workMode} onChange={(event) => setWorkMode(event.target.value)}>
                {workModes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Type
              <select value={type} onChange={(event) => setType(event.target.value)}>
                {jobTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </form>
          <p className="results-count">
            {filtered.length} {filtered.length === 1 ? 'role matches' : 'roles match'} your search
          </p>
          {filtered.length ? (
            <div className="job-grid">
              {filtered.map((job, index) => (
                <Reveal key={job.id} delay={index * 40}>
                  <JobCard job={job} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No roles match those filters</h2>
              <p>Try a broader search, or contact us and we will keep you in mind for upcoming openings.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
