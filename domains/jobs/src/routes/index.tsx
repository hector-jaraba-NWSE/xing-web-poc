import { createFileRoute } from '@tanstack/react-router'
import { JobSearch } from '../JobSearch'

export const Route = createFileRoute('/jobs/')({
  component: JobSearch,
})
