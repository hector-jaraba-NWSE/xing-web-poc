import { use } from 'react'
import styles from './panel.module.css'

import type { ServerFault } from './serverFault'

export type Simulation = ServerFault | 'render' | Promise<void> | null

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
function rejectAfter(ms: number, message: string) {
  return delay(ms).then(() => {
    throw Error(message)
  })
}

export function SimulatedFailure({ scenario }: { scenario: Simulation }) {
  if (scenario instanceof Promise) use(scenario)
  if (scenario === 'render' || (scenario === 'ssr-render' && import.meta.env.SSR))
    throw Error('Simulated recommendations failure')
  return null
}

export function IsolationControls({ simulate }: { simulate: (value: Simulation) => void }) {
  return (
    <details className={styles.lab} id="isolation" open>
      <summary>Test isolation</summary>
      <p>Simulate a failure here. You can still read and save the job.</p>
      <div>
        <button onClick={() => simulate(rejectAfter(250, 'Simulated download error'))}>
          Download error
        </button>
        <button onClick={() => simulate('render')}>Render error</button>
        <button onClick={() => simulate(delay(2000))}>Slow load</button>
        <button onClick={() => simulate(rejectAfter(3000, 'Simulated timeout'))}>Timeout</button>
      </div>
      <a href="?demo=ssr" target="_blank" rel="noopener">
        SSR import failure ↗
      </a>
      <a href="?demo=ssr-render" target="_blank" rel="noopener">
        SSR render error ↗
      </a>
      <a href="?demo=ssr-timeout" target="_blank" rel="noopener">
        SSR timeout ↗
      </a>
      <code>@xing/recommendations · React.lazy</code>
    </details>
  )
}
