import tidal from './logos/tidal.svg?no-inline'
import forma from './logos/forma.svg?no-inline'
import grove from './logos/grove.svg?no-inline'

export const jobs = [
  {
    id: '42',
    title: 'Senior Frontend Engineer',
    company: 'Tidal Works',
    logo: tidal,
    location: 'Hamburg',
    mode: 'Hybrid',
    salary: '€78,000 – €92,000',
    intro:
      'Help port teams plan the next arrival. Our live map brings vessel movements, berth schedules and weather into one view for dispatchers across the North Sea.',
    tasks: [
      'Build fast, keyboard-friendly map controls with React and TypeScript.',
      'Test new planning tools with dispatchers on the Hamburg waterfront.',
      'Guide two engineers through code reviews and pairing sessions.',
    ],
    offer:
      'Work from our Speicherstadt studio twice a week. You choose the rest of your schedule, with 30 days of leave and a yearly learning budget.',
  },
  {
    id: '17',
    title: 'Product Designer',
    company: 'Forma Studio',
    logo: forma,
    location: 'Berlin',
    mode: 'On-site',
    salary: '€62,000 – €75,000',
    intro:
      'Design the tools architects use to explore materials and share project plans. You’ll join a small product team in a converted print shop in Kreuzberg.',
    tasks: [
      'Interview architects and turn their workflows into prototypes.',
      'Work with engineers on accessible drawing tools.',
      'Maintain a library of patterns for the editor.',
    ],
    offer:
      'Choose a four or five day schedule with a dedicated desk, a workshop membership and a monthly gallery day.',
  },
  {
    id: '83',
    title: 'Data Analyst',
    company: 'Grove Energy',
    logo: grove,
    location: 'Munich',
    mode: 'Remote',
    salary: '€58,000 – €72,000',
    intro:
      'Help neighbourhoods share solar energy. We use smart meter data to forecast local demand and show tenants how much power comes from their roof.',
    tasks: [
      'Explore seasonal changes in electricity use with SQL.',
      'Validate forecasts against field measurements.',
      'Explain savings to housing cooperatives in clear reports.',
    ],
    offer:
      'Work anywhere in Germany, with a home office budget and quarterly team weeks in Munich.',
  },
]

export type Job = (typeof jobs)[number]

export function findJob(id: string) {
  return jobs.find((job) => job.id === id)
}

export function searchJobs(query: string) {
  const term = query.trim().toLowerCase()
  if (!term) return jobs
  return jobs.filter(({ title, company, location, mode }) =>
    [title, company, location, mode].join(' ').toLowerCase().includes(term),
  )
}
