# XING web · Option A

One TanStack Start app serves Jobs, Job details and Companies. Product teams own routes and React code in Bun workspaces. Vite builds the client and server together. A release rolls back as a whole.

## Start developing

Use Node 22.17.0, Bun 1.4.4 and access to the New Work JFrog registry configured in this workspace. Run from the repository root.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [the dev server](http://127.0.0.1:5173/). Edit [JobDetail.tsx](domains/jobs/src/JobDetail.tsx) to change a heading or [companies.module.css](domains/companies/src/companies.module.css) to change the Companies banner. Vite refreshes the page as you work.

## Where a change belongs

| Change                                              | Start here                                                         |
| --------------------------------------------------- | ------------------------------------------------------------------ |
| Search, job details, job URL handling               | [Jobs](domains/jobs/src)                                           |
| The company directory, its illustration and CSS     | [Companies](domains/companies/src)                                 |
| Which jobs appear beside a job posting              | [Recommendations](domains/recommendations/src/RecommendedJobs.tsx) |
| Shared job fixtures, employer logos and saved jobs  | [Job catalog](packages/job-catalog/src)                            |
| Document, header, navigation and common page errors | [Web app](apps/web/src)                                            |

Use relative imports inside a workspace. To consume another team's code, declare a `workspace:*` dependency and import the package's public export. Run `bun run boundaries` to catch imports that reach through another workspace's folders.

### Add a page to Jobs

Create `domains/jobs/src/routes/saved.tsx` while the dev server runs.

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { useSaved } from '@xing/job-catalog/saved'

export const Route = createFileRoute('/jobs/saved')({
  component: SavedJobs,
})

function SavedJobs() {
  const { ids } = useSaved()
  return <h1>Saved jobs ({ids.length})</h1>
}
```

Visit `/jobs/saved`. TanStack discovers the file and generates the typed route tree. Add a link where users need it. Keep data loading and HTTP behavior in the route, and use ordinary React modules for the UI. See [the dynamic job route](domains/jobs/src/routes/$jobId.tsx) for a loader and a 404.

For a new URL domain, add a workspace under `domains/`, declare it in [the web package](apps/web/package.json) and mount its route directory once with `physical()` in [vite.config.ts](apps/web/vite.config.ts). For a widget, export a React component and import it where it appears. Only a new URL domain needs a route mount.

## How the app works

- **Routing** uses [TanStack virtual file routes](https://tanstack.com/router/latest/docs/framework/react/routing/virtual-file-routes). A dev-only Vite hook watches the mounted directories outside the app root for file additions and removals. TanStack owns route generation.
- **Rendering** uses Start and Nitro for SSR and React for hydration. The app supplies one saved-jobs provider per document. State survives navigation and resets on reload.
- **Code splitting** uses TanStack's route splitting and Vite's normal asset imports. React has a separate browser chunk to reduce cache invalidation. The [Recommendations package](domains/recommendations/package.json) exports a synchronous component for SSR and a lazy entry for browsers. Jobs imports its stylesheet so the initial HTML is styled even without JavaScript.
- **Builds** use [Turborepo](turbo.json) to track workspace inputs and cache task outputs. Vite consumes product source directly. A product change invalidates the dependent app build. Unchanged task outputs can be reused. There is no custom xinglet compiler, runtime manifest request, remote module registry or independent widget rollback.

## Verify the production build

```sh
bun run verify
bun run start
```

Verification checks package boundaries, builds the app, type-checks it and runs unit and browser tests. Playwright launches a disposable server on port 3100 using installed Chrome. The SSR error test deliberately logs a simulated exception. Start serves the verified build on [port 3000](http://127.0.0.1:3000/). Restart it after rebuilding.

1. Open [Jobs](http://127.0.0.1:3000/jobs), filter the list and open a posting. Save it and follow **Companies**. The saved marker should follow you.
2. On [Job details](http://127.0.0.1:3000/jobs/42), select **Render error** or **Timeout**. You can still save the job. Retry the recommendations to recover locally. The controls simulate failures. The browser suite also blocks a real widget chunk and injects a page render error.
3. In DevTools Network, reload Jobs, then open a posting and Companies. The browser requests the recommendations chunk on Job details and the skyline SVG on Companies.
4. Disable JavaScript and reload Job details. Job content, the recommended links, navigation and styles still work.

`VITE_DEMO=0 bun run build` removes the demo controls and opens Jobs at the root URL. Use `bun run build` to restore the demo before running the browser suite.

## Limits

The PoC uses fictional data. A real failed lazy import offers a page reload because the browser or React can cache the rejection. A reload clears saved jobs. Boundaries handle render failures within one application, while a blocked event loop or process failure can affect every route. This demo does not benchmark production traffic, Crate's dependency graph, authentication or GraphQL.

The XING mark comes from Crate's XDS LogoXINGLogoDuo.
