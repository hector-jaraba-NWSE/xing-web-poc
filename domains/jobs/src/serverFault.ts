export type ServerFault = 'ssr' | 'ssr-render' | 'ssr-timeout'

// Failures are local to the demo request. Never change the shared module cache.
export async function serverFault(search: string): Promise<ServerFault | null> {
  const fault = new URLSearchParams(search).get('demo')
  if (fault === 'page-ssr') throw Error('Simulated job loader failure')
  if (fault === 'ssr-timeout') await new Promise((resolve) => setTimeout(resolve, 400))
  return fault === 'ssr' || fault === 'ssr-render' || fault === 'ssr-timeout' ? fault : null
}
