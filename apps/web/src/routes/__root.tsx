import { createRootRoute, HeadContent, Link, Outlet, Scripts } from '@tanstack/react-router'
import { SavedProvider, useSaved, Bookmark } from '@xing/job-catalog/saved'
import Logo from '../Logo'
import '../style.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Jobs | XING' },
    ],
    links: [{ rel: 'icon', href: '/icon.svg' }],
  }),
  component: () => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <SavedProvider>
          <Header />
          <main>
            <Outlet />
          </main>
          {import.meta.env.VITE_DEMO === '1' && (
            <footer>
              <strong>Option A</strong>
              <span>TanStack Start</span>
              <span>One application build</span>
            </footer>
          )}
        </SavedProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: () => (
    <section>
      <h1>Page not found</h1>
      <Link to="/jobs">Back to jobs</Link>
    </section>
  ),
})

function Header() {
  const { ids } = useSaved()
  return (
    <header>
      <nav>
        <Logo width="100" aria-label="XING" role="img" />
        <Link to="/jobs">Jobs</Link>
        <Link to="/companies">Companies</Link>
        {import.meta.env.VITE_DEMO === '1' && (
          <Link className="demo-link" to="/jobs/$jobId" params={{ jobId: '42' }} hash="isolation">
            Isolation demo
          </Link>
        )}
        <span role="status">
          <Bookmark filled={ids.length > 0} />
          Saved <b>{ids.length}</b>
        </span>
      </nav>
    </header>
  )
}
