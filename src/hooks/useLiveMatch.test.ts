import { renderHook, act } from '@testing-library/react'
import { useLiveMatch } from './useLiveMatch'
import type { Match } from '@/types'
import { MatchStatus, CompetitionId } from '@/types'

function createMockMatch(overrides: Partial<Match> = {}): Match {
  return {
    id: 'match-test',
    homeTeam: { id: 'home', name: 'Home FC', shortName: 'HFC' },
    awayTeam: { id: 'away', name: 'Away FC', shortName: 'AFC' },
    homeScore: 0,
    awayScore: 0,
    status: MatchStatus.Live,
    competitionId: CompetitionId.LigaProfesional,
    datetime: '2026-03-11T20:00:00Z',
    venue: 'Test Stadium',
    stats: {
      possession: 50,
      shotsTotal: [0, 0],
      shotsOnTarget: [0, 0],
      corners: [0, 0],
      fouls: [0, 0],
      yellowCards: [0, 0],
      redCards: [0, 0],
    },
    events: [],
    ...overrides,
  }
}

describe('useLiveMatch', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes minute from match.currentMinute', () => {
    const match = createMockMatch({ currentMinute: 35 })
    const { result } = renderHook(() => useLiveMatch(match))
    expect(result.current.minute).toBe(35)
  })

  it('initializes minute to 0 when currentMinute is undefined', () => {
    const match = createMockMatch({ currentMinute: undefined })
    const { result } = renderHook(() => useLiveMatch(match))
    expect(result.current.minute).toBe(0)
  })

  it('advances minute by 1 every 30 seconds', () => {
    const match = createMockMatch({ currentMinute: 0 })
    const { result } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.minute).toBe(1)

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.minute).toBe(2)
  })

  it('keeps possession clamped between 30 and 70', () => {
    const match = createMockMatch()
    const { result } = renderHook(() => useLiveMatch(match))

    for (let i = 0; i < 100; i++) {
      act(() => { vi.advanceTimersByTime(30_000) })
    }

    // After many ticks the possession should still be within bounds
    // (match finishes at 90, so we check the final state)
    expect(result.current.stats.possession).toBeGreaterThanOrEqual(30)
    expect(result.current.stats.possession).toBeLessThanOrEqual(70)
  })

  it('shots on target only increments when shots total incremented', () => {
    const match = createMockMatch()
    const { result } = renderHook(() => useLiveMatch(match))

    // Advance many ticks to get statistical data
    for (let i = 0; i < 50; i++) {
      act(() => { vi.advanceTimersByTime(30_000) })
    }

    // Shots on target must always be <= shots total
    expect(result.current.stats.shotsOnTarget[0]).toBeLessThanOrEqual(result.current.stats.shotsTotal[0])
    expect(result.current.stats.shotsOnTarget[1]).toBeLessThanOrEqual(result.current.stats.shotsTotal[1])
  })

  it('finishes at minute 90 and stops updating', () => {
    const match = createMockMatch({ currentMinute: 88 })
    const { result } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) }) // 89
    expect(result.current.status).toBe('running')

    act(() => { vi.advanceTimersByTime(30_000) }) // 90
    expect(result.current.status).toBe('finished')
    expect(result.current.minute).toBe(90)

    const frozenStats = { ...result.current.stats }
    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.minute).toBe(90)
    expect(result.current.stats.possession).toBe(frozenStats.possession)
  })

  it('appends events to feed when tick minute matches event minute', () => {
    const match = createMockMatch({
      currentMinute: 0,
      events: [
        { minute: 2, type: 'goal', player: 'Test Player', side: 'home' },
        { minute: 5, type: 'yellow', player: 'Yellow Player', side: 'away' },
      ],
    })
    const { result } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) }) // minute 1
    expect(result.current.feedEvents).toHaveLength(0)

    act(() => { vi.advanceTimersByTime(30_000) }) // minute 2
    expect(result.current.feedEvents).toHaveLength(1)
    expect(result.current.feedEvents[0].player).toBe('Test Player')
  })

  it('increments homeScore when a home goal event fires', () => {
    const match = createMockMatch({
      currentMinute: 0,
      homeScore: 0,
      events: [
        { minute: 1, type: 'goal', player: 'Scorer', side: 'home' },
      ],
    })
    const { result } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.homeScore).toBe(1)
    expect(result.current.awayScore).toBe(0)
  })

  it('increments awayScore when an away goal event fires', () => {
    const match = createMockMatch({
      currentMinute: 0,
      awayScore: 0,
      events: [
        { minute: 1, type: 'goal', player: 'Away Scorer', side: 'away' },
      ],
    })
    const { result } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.homeScore).toBe(0)
    expect(result.current.awayScore).toBe(1)
  })

  it('pauses and resumes correctly without resetting minute', () => {
    const match = createMockMatch({ currentMinute: 0 })
    const { result } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) }) // minute 1
    act(() => { vi.advanceTimersByTime(30_000) }) // minute 2
    expect(result.current.minute).toBe(2)

    act(() => { result.current.pause() })
    expect(result.current.status).toBe('paused')

    act(() => { vi.advanceTimersByTime(60_000) })
    expect(result.current.minute).toBe(2) // no change while paused

    act(() => { result.current.resume() })
    expect(result.current.status).toBe('running')

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.minute).toBe(3) // resumes from 2, not 0
  })

  it('clears interval on unmount — no state updates after', () => {
    const match = createMockMatch({ currentMinute: 0 })
    const { result, unmount } = renderHook(() => useLiveMatch(match))

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(result.current.minute).toBe(1)

    unmount()

    // After unmount, advancing timers should not cause errors
    // (no "setState on unmounted component")
    act(() => { vi.advanceTimersByTime(90_000) })
    // If we got here without error, the interval was cleaned up
    expect(result.current.minute).toBe(1)
  })

  it('initializes with default stats when match.stats is null', () => {
    const match = createMockMatch({ stats: null })
    const { result } = renderHook(() => useLiveMatch(match))

    expect(result.current.stats.possession).toBe(50)
    expect(result.current.stats.shotsTotal).toEqual([0, 0])
  })
})
