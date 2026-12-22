import { lazy } from 'react'

// The server uses the regular component so the list works without JavaScript.
export default lazy(() => import('./RecommendedJobs'))
