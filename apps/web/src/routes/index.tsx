import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  beforeLoad() {
    if (import.meta.env.VITE_DEMO === '1') {
      throw redirect({ to: '/jobs/$jobId', params: { jobId: '42' }, hash: 'isolation' })
    }
    throw redirect({ to: '/jobs' })
  },
})
