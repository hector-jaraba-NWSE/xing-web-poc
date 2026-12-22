import { searchJobs } from '@xing/job-catalog'
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useSaved, Bookmark } from '@xing/job-catalog/saved'
import { Employer } from '@xing/job-catalog/employer'
import { JobMetadata } from './JobMetadata'
import styles from './jobs.module.css'

export function JobSearch() {
  const { ids } = useSaved()
  const [query, setQuery] = useState('')
  const matches = searchJobs(query)
  return (
    <>
      <h1>Find your next job</h1>
      <label className={styles.search}>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          aria-label="Filter jobs"
          placeholder="Job title, company or city"
        />
      </label>
      <p className={styles.count} role="status">
        {matches.length} {matches.length === 1 ? 'job' : 'jobs'}
      </p>
      {matches.length ? (
        <ul className={styles.list}>
          {matches.map((job) => (
            <li key={job.id}>
              <Employer job={job} />
              <div>
                <h2>
                  <Link to="/jobs/$jobId" params={{ jobId: job.id }}>
                    {job.title}
                  </Link>
                </h2>
                <p>{job.company}</p>
                <JobMetadata job={job} />
              </div>
              {ids.includes(job.id) ? (
                <span className="saved">
                  <Bookmark filled />
                  Saved
                </span>
              ) : (
                <svg
                  className={styles.go}
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <section className={styles.empty}>
          <h2>No matching jobs</h2>
          <p>Try a different title, company or city.</p>
          <button onClick={() => setQuery('')}>Clear filter</button>
        </section>
      )}
    </>
  )
}
