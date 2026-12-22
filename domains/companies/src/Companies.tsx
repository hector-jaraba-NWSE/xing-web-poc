import { Link } from '@tanstack/react-router'
import { jobs } from '@xing/job-catalog'
import { Employer } from '@xing/job-catalog/employer'
import { useSaved } from '@xing/job-catalog/saved'
import skyline from './skyline.svg?no-inline'
import styles from './companies.module.css'

export function Companies() {
  const { ids } = useSaved()
  return (
    <>
      <div className={styles.intro}>
        <div>
          <h1>Companies hiring now</h1>
          <p>Explore open roles at {jobs.length} companies in Germany.</p>
        </div>
        <img width="300" height="164" alt="" src={skyline} />
      </div>
      <ul className={styles.list}>
        {jobs.map((job) => (
          <li key={job.id}>
            <Employer job={job} />
            <div>
              <h2>{job.company}</h2>
              <p>
                {job.location} · {job.mode}
              </p>
            </div>
            <Link to="/jobs/$jobId" params={{ jobId: job.id }}>
              {job.title} <span aria-hidden="true">→</span>
            </Link>
            {ids.includes(job.id) && <small className="saved">Saved</small>}
          </li>
        ))}
      </ul>
    </>
  )
}
