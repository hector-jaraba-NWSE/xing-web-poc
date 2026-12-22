import { createFileRoute } from '@tanstack/react-router'
import { Companies } from '../Companies'

export const Route = createFileRoute('/companies/')({
  head: () => ({ meta: [{ title: 'Companies | XING' }] }),
  component: Companies,
})
