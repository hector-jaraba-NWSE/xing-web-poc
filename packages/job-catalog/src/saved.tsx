import { createContext, useState, useContext, type ReactNode } from 'react'

const Saved = createContext<{ ids: string[]; toggle: (id: string) => void } | null>(null)

export function SavedProvider({ children }: { children: ReactNode }) {
  const [ids, set] = useState<string[]>([])
  function toggle(id: string) {
    set((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]))
  }
  return <Saved.Provider value={{ ids, toggle }}>{children}</Saved.Provider>
}

export function useSaved() {
  const value = useContext(Saved)
  if (!value) throw Error('Missing saved jobs provider')
  return value
}

export function Bookmark({ filled = false }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z" />
    </svg>
  )
}
