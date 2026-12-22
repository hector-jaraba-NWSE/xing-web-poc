import { Link } from '@tanstack/react-router'
import { jobs } from '@xing/job-catalog'
import { Employer } from '@xing/job-catalog/employer'
import { useSaved } from '@xing/job-catalog/saved'

export default function RecommendedJobs({ currentId }: { currentId: string }) {
  const { ids } = useSaved()
  return (
    <ul className="recommendations">
      {jobs
        .filter((other) => other.id !== currentId)
        .map((other) => (
          <li key={other.id}>
            <Link to="/jobs/$jobId" params={{ jobId: other.id }}>
              <Employer job={other} />
              <span>
                {other.title}
                <small>
                  {other.company} · {other.location}
                </small>
                {ids.includes(other.id) && <small className="saved">Saved</small>}
              </span>
            </Link>
          </li>
        ))}
    </ul>
  )
}
