import { useState, useEffect, useRef, useCallback } from 'react'
import type { Match, MatchStats, MatchEvent } from '@/types'

/**
 * Represents the current state of a simulated live match.
 *
 * @property minute - Current simulated minute (0–90), advances every 30-second tick
 * @property homeScore - Home team's live score, incremented by goal events
 * @property awayScore - Away team's live score, incremented by goal events
 * @property stats - Live match statistics (possession, shots, corners, fouls)
 * @property feedEvents - Array of match events that have occurred at or before current minute
 * @property status - Simulation state: 'running' (active), 'paused' (frozen), or 'finished' (at minute 90+)
 */
export interface LiveMatchState {
  minute: number
  homeScore: number
  awayScore: number
  stats: MatchStats
  feedEvents: MatchEvent[]
  status: 'running' | 'paused' | 'finished'
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function randomDelta(min: number, max: number): number {
  const magnitude = min + Math.random() * (max - min)
  return Math.random() < 0.5 ? -magnitude : magnitude
}

function incrementStat(tuple: [number, number]): [number, number] {
  const homeInc = Math.random() < 0.5 ? 1 : 0
  const awayInc = Math.random() < 0.5 ? 1 : 0
  return [tuple[0] + homeInc, tuple[1] + awayInc]
}

function incrementRareStat(tuple: [number, number]): [number, number] {
  const homeInc = Math.random() < 0.10 ? 1 : 0
  const awayInc = Math.random() < 0.10 ? 1 : 0
  return [tuple[0] + homeInc, tuple[1] + awayInc]
}

/**
 * Custom hook that simulates a live match with minute advancement, dynamic statistics, and event-driven scoring.
 *
 * **Simulation Details:**
 * - **Ticks**: Every 30 seconds, minute advances by 1
 * - **Initialization**: Starts at match.currentMinute if defined, else 0
 * - **Possession**: Fluctuates ±2–5% per tick, clamped to [30%, 70%]
 * - **Shots**: Each team has 50% chance to increment shots total per tick; shots on target increment at 50% probability when shots total increments
 * - **Corners & Fouls**: Each stat has 10% chance to increment per tick for each team
 * - **Events**: When minute equals an event's minute, that event is appended to feedEvents
 * - **Goals**: Goal events increment homeScore or awayScore based on event.side
 * - **Finish**: At minute 90, simulation stops, stats freeze, status becomes 'finished'
 * - **Cleanup**: Interval is cleared on unmount; no state updates occur after unmount
 *
 * @param match - A Match object with currentMinute, homeScore, awayScore, stats, and events
 * @returns Object containing current simulation state (minute, homeScore, awayScore, stats, feedEvents, status) plus pause() and resume() functions
 *
 * @example
 * ```tsx
 * const { minute, homeScore, awayScore, stats, feedEvents, status, pause, resume } = useLiveMatch(match)
 * ```
 */
export function useLiveMatch(match: Match) {
  const initialStats: MatchStats = match.stats ?? {
    possession: 50,
    shotsTotal: [0, 0],
    shotsOnTarget: [0, 0],
    corners: [0, 0],
    fouls: [0, 0],
    yellowCards: [0, 0],
    redCards: [0, 0],
  }

  const [state, setState] = useState<LiveMatchState>({
    minute: match.currentMinute ?? 0,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    stats: { ...initialStats },
    feedEvents: [],
    status: 'running',
  })

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const eventsRef = useRef(match.events)

  const tick = useCallback(() => {
    setState((prev) => {
      if (prev.status === 'finished') return prev

      const nextMinute = prev.minute + 1
      const newPossession = clamp(
        prev.stats.possession + randomDelta(2, 5),
        30,
        70,
      )

      const newShotsTotal = incrementStat(prev.stats.shotsTotal)
      const homeShotsInc = newShotsTotal[0] - prev.stats.shotsTotal[0]
      const awayShotsInc = newShotsTotal[1] - prev.stats.shotsTotal[1]

      const newShotsOnTarget: [number, number] = [
        prev.stats.shotsOnTarget[0] + (homeShotsInc && Math.random() < 0.5 ? 1 : 0),
        prev.stats.shotsOnTarget[1] + (awayShotsInc && Math.random() < 0.5 ? 1 : 0),
      ]

      const newCorners = incrementRareStat(prev.stats.corners)
      const newFouls = incrementRareStat(prev.stats.fouls)

      const tickEvents = eventsRef.current.filter((e) => e.minute === nextMinute)

      let newHomeScore = prev.homeScore
      let newAwayScore = prev.awayScore
      for (const event of tickEvents) {
        if (event.type === 'goal') {
          if (event.side === 'home') newHomeScore++
          else newAwayScore++
        }
      }

      const newFeedEvents = tickEvents.length > 0
        ? [...prev.feedEvents, ...tickEvents]
        : prev.feedEvents

      const finished = nextMinute >= 90

      if (finished && intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }

      return {
        minute: nextMinute,
        homeScore: newHomeScore,
        awayScore: newAwayScore,
        stats: {
          ...prev.stats,
          possession: newPossession,
          shotsTotal: newShotsTotal,
          shotsOnTarget: newShotsOnTarget,
          corners: newCorners,
          fouls: newFouls,
        },
        feedEvents: newFeedEvents,
        status: finished ? 'finished' : prev.status,
      }
    })
  }, [])

  const startInterval = useCallback(() => {
    if (intervalRef.current) return
    intervalRef.current = setInterval(tick, 30_000)
  }, [tick])

  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setState((prev) => (prev.status === 'running' ? { ...prev, status: 'paused' } : prev))
  }, [])

  const resume = useCallback(() => {
    setState((prev) => {
      if (prev.status !== 'paused') return prev
      startInterval()
      return { ...prev, status: 'running' }
    })
  }, [startInterval])

  useEffect(() => {
    startInterval()
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [startInterval])

  return { ...state, pause, resume }
}
