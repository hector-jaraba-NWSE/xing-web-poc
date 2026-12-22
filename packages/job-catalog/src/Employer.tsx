import type { Job } from './jobs'

export function Employer({ job }: { job: Job }) {
  return <img className="employer" width="60" height="60" src={job.logo} alt="" />
}
