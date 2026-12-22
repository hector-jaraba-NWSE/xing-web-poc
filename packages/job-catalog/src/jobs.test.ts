import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findJob, jobs, searchJobs } from './jobs'

test('job IDs identify one role and unknown IDs stay missing', () => {
  assert.equal(new Set(jobs.map((job) => job.id)).size, jobs.length)
  assert.equal(findJob('42')?.company, 'Tidal Works')
  assert.equal(findJob('missing'), undefined)
})

test('filters by role, employer, city or working mode', () => {
  for (const term of ['  frontend ', 'tidal', 'works hamburg', 'HAMBURG', 'Hybrid']) {
    assert.deepEqual(
      searchJobs(term).map((job) => job.id),
      ['42'],
    )
  }
  assert.deepEqual(searchJobs(' '), jobs)
  assert.deepEqual(searchJobs('missing'), [])
})
