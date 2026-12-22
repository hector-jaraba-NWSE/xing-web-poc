import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import styles from '../panel.module.css'
import { JobDetail } from '../JobDetail'
import { RecommendationPanel } from '../RecommendationPanel'
import { serverFault } from '../serverFault'

export const Route = createFileRoute('/jobs/$jobId')({
  loader: async ({ params, location }) => {
    const { findJob } = await import('@xing/job-catalog')
    const job = findJob(params.jobId)
    if (!job) throw notFound()
    const fault =
      import.meta.env.SSR && import.meta.env.VITE_DEMO === '1'
        ? await serverFault(location.searchStr)
        : null
    return { job, fault }
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? loaderData.job.title + ' | XING' : 'Job not found | XING' }],
  }),
  component: JobPage,
  notFoundComponent: () => (
    <section>
      <h1>Job not found</h1>
      <Link to="/jobs">Back to jobs</Link>
    </section>
  ),
})

function JobPage() {
  const { job, fault } = Route.useLoaderData()
  return (
    <div className={styles.layout}>
      <div>
        <JobDetail job={job} />
      </div>
      <RecommendationPanel key={job.id} jobId={job.id} initialFault={fault} />
    </div>
  )
}
