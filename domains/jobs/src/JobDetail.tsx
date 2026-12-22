import type { Job } from '@xing/job-catalog'
import { Link } from '@tanstack/react-router'
import { useSaved, Bookmark } from '@xing/job-catalog/saved'
import { Employer } from '@xing/job-catalog/employer'
import { JobMetadata } from './JobMetadata'
import styles from './jobs.module.css'

export function JobDetail({ job }: { job: Job }) {
  const { ids, toggle } = useSaved()
  const saved = ids.includes(job.id)
  return (
    <>
      <Link className={styles.back} to="/jobs">
        <span aria-hidden="true">←</span> Back to jobs
      </Link>
      <article className={styles.detail}>
        <div className={styles.top}>
          <Employer job={job} />
          <strong>{job.company}</strong>
          <button aria-pressed={saved} onClick={() => toggle(job.id)}>
            <Bookmark filled={saved} />
            {saved ? 'Saved' : 'Save job'}
          </button>
        </div>
        <h1>{job.title}</h1>
        <JobMetadata job={job} />
        <p className={styles.salary}>{job.salary} per year</p>
        <hr />
        <h2>About the role</h2>
        <p>{job.intro}</p>
        <h2>What you’ll do</h2>
        <ul>
          {job.tasks.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <h2>Working here</h2>
        <p>{job.offer}</p>
      </article>
    </>
  )
}
