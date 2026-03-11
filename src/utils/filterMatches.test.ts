import { describe, it, expect } from 'vitest'
import { filterMatchesByCompetition, COMPETITION_DISPLAY_NAMES } from './filterMatches'
import { matches } from '@/data/matches'
import { MatchStatus } from '@/types'

describe('filterMatchesByCompetition', () => {
  it('returns only matches for liga-profesional', () => {
    const result = filterMatchesByCompetition(matches, 'liga-profesional')
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((m) => m.competitionId === 'liga-profesional')).toBe(true)
  })

  it('returns only matches for copa-libertadores', () => {
    const result = filterMatchesByCompetition(matches, 'copa-libertadores')
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((m) => m.competitionId === 'copa-libertadores')).toBe(true)
  })

  it('returns only matches for copa-argentina', () => {
    const result = filterMatchesByCompetition(matches, 'copa-argentina')
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((m) => m.competitionId === 'copa-argentina')).toBe(true)
  })

  it('returns empty array for unknown competition', () => {
    const result = filterMatchesByCompetition(matches, 'unknown')
    expect(result).toEqual([])
  })

  it('returns empty array for empty input', () => {
    const result = filterMatchesByCompetition([], 'liga-profesional')
    expect(result).toEqual([])
  })
})

describe('COMPETITION_DISPLAY_NAMES', () => {
  it('maps liga-profesional to full name', () => {
    expect(COMPETITION_DISPLAY_NAMES['liga-profesional']).toBe('Liga Profesional Argentina')
  })

  it('maps copa-libertadores to full name', () => {
    expect(COMPETITION_DISPLAY_NAMES['copa-libertadores']).toBe('Copa Libertadores')
  })

  it('maps copa-argentina to full name', () => {
    expect(COMPETITION_DISPLAY_NAMES['copa-argentina']).toBe('Copa Argentina')
  })
})

describe('matches dataset integrity', () => {
  it('contains exactly 15 matches', () => {
    expect(matches).toHaveLength(15)
  })

  it('has 5 finished, 3 live, 7 upcoming', () => {
    const finished = matches.filter((m) => m.status === MatchStatus.Finished)
    const live = matches.filter((m) => m.status === MatchStatus.Live)
    const upcoming = matches.filter((m) => m.status === MatchStatus.Upcoming)
    expect(finished).toHaveLength(5)
    expect(live).toHaveLength(3)
    expect(upcoming).toHaveLength(7)
  })

  it('distributes matches across all three competitions', () => {
    const liga = matches.filter((m) => m.competitionId === 'liga-profesional')
    const libertadores = matches.filter((m) => m.competitionId === 'copa-libertadores')
    const argentina = matches.filter((m) => m.competitionId === 'copa-argentina')
    expect(liga.length).toBeGreaterThan(0)
    expect(libertadores.length).toBeGreaterThan(0)
    expect(argentina.length).toBeGreaterThan(0)
  })

  it('all live match events have minute <= 90 (AA-008)', () => {
    const liveMatches = matches.filter((m) => m.status === MatchStatus.Live)
    for (const match of liveMatches) {
      for (const event of match.events) {
        expect(event.minute).toBeLessThanOrEqual(90)
      }
    }
  })
})
