import type { Job } from '@xing/job-catalog'
import styles from './jobs.module.css'

export function JobMetadata({ job }: { job: Job }) {
  return (
    <div className={styles.meta}>
      <span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M10 18S3.5 12 3.5 8A6.5 6.5 0 0 1 16.5 8Q16.5 12 10 18Z" />
          <circle cx="10" cy="8" r="2.2" />
        </svg>
        {job.location}
      </span>
      <span>{job.mode}</span>
      <span>Full-time</span>
    </div>
  )
}
