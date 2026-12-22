import { Suspense, useState } from 'react'
import { CatchBoundary } from '@tanstack/react-router'
import { IsolationControls, SimulatedFailure, type Simulation } from './demo'
import type { ServerFault } from './serverFault'
import RecommendedJobs from '@xing/recommendations'
import '@xing/recommendations/style.css'
import styles from './panel.module.css'

type Props = { jobId: string; initialFault: ServerFault | null }

export function RecommendationPanel({ jobId, initialFault }: Props) {
  const [scenario, simulate] = useState<Simulation>(initialFault)
  const unavailable = (
    <div className={styles.failure}>
      <p role="alert">Recommendations unavailable</p>
      <p>You can still read and save this job.</p>
      {scenario ? (
        <button onClick={() => simulate(null)}>Retry recommendations</button>
      ) : (
        <button onClick={() => window.location.reload()}>Reload page</button>
      )}
    </div>
  )
  return (
    <aside aria-label="Recommended jobs">
      <h2>Recommended jobs</h2>
      <CatchBoundary getResetKey={() => scenario} errorComponent={() => unavailable}>
        <Suspense
          fallback={
            <p className={styles.loading} role="status">
              Loading recommendations…
            </p>
          }
        >
          {scenario === 'ssr' || scenario === 'ssr-timeout' ? (
            unavailable
          ) : (
            <>
              {import.meta.env.VITE_DEMO === '1' && <SimulatedFailure scenario={scenario} />}
              <RecommendedJobs currentId={jobId} />
            </>
          )}
        </Suspense>
      </CatchBoundary>
      {import.meta.env.VITE_DEMO === '1' && <IsolationControls simulate={simulate} />}
    </aside>
  )
}
