import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import JobCard from '../components/JobCard'
import { categories, jobs, jobTypes, workModes } from '../data/jobs'

export default function Jobs() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [category, setCategory] = useState('All')
  const [workMode, setWorkMode] = useState('All')
  const [type, setType] = useState('All')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return jobs.filter((job) => {
      const matchesQuery =
        !needle ||
        [job.title, job.company, job.location, job.category, ...job.skills]
          .join(' ')
          .toLowerCase()
          .includes(needle)
      const matchesCategory = category === 'All' || job.category === category
      const matchesMode = workMode === 'All' || job.workMode === workMode
      const matchesType = type === 'All' || job.type === type
      return matchesQuery && matchesCategory && matchesMode && matchesType
    })
  }, [query, category, workMode, type])

  return (
    <>
      <PageHero
        eyebrow="Open roles"
        title="Find your next IT job"
        text="Search current openings across software, cloud, data, security, and IT leadership. Filter by specialty, work mode, and employment type."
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
              Specialty
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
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
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} />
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
