import { describe, it, expect } from 'vitest'
import type { Match } from '@/types/match.types'
import { matches } from '@/data/matches'

describe('Project scaffold', () => {
  it('resolves @/types path alias', () => {
    const match: Partial<Match> = { id: 'test-1' }
    expect(match.id).toBe('test-1')
  })

  it('resolves @/data/matches path alias', () => {
    expect(Array.isArray(matches)).toBe(true)
  })
})
