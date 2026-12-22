import { Link } from '@tanstack/react-router'

export function PagePending() {
  return <p role="status">Loading page…</p>
}

export function PageFailure() {
  return (
    <section role="alert">
      <h1>Couldn’t load this page</h1>
      <p>Try reloading the page or return to jobs.</p>
      <button onClick={() => window.location.reload()}>Reload page</button>
      <Link to="/jobs">Back to jobs</Link>
    </section>
  )
}
