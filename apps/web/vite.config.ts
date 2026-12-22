import { resolve } from 'node:path'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { index, physical, rootRoute } from '@tanstack/virtual-file-routes'
import react from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

// Paths are relative to apps/web/src/routes. Each domain owns its entire subtree.
const domains = [
  physical('/jobs', '../../../../domains/jobs/src/routes'),
  physical('/companies', '../../../../domains/companies/src/routes'),
]
const routes = rootRoute('__root.tsx', [index('index.tsx'), ...domains])

export default defineConfig({
  plugins: [
    tanstackStart({ router: { virtualRouteConfig: routes } }),
    {
      name: 'watch-domain-routes',
      apply: 'serve',
      configureServer(server) {
        // Vite normally only watches existing imports outside apps/web.
        server.watcher.add(
          domains.map(({ directory }) => resolve(server.config.root, 'src/routes', directory)),
        )
      },
    },
    react(),
    nitro({ preset: 'node-server' }),
  ],
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            // Keep the JSX runtime independent of the changing route index.
            codeSplitting: {
              groups: [
                {
                  name: 'react-runtime',
                  test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                },
              ],
            },
          },
        },
      },
    },
  },
})
