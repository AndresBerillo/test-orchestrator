import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router-dom'
import { matches } from '@/data/matches'
import { MatchStatus } from '@/types'
import { useLiveMatch } from '@/hooks/useLiveMatch'
import { ScoreBoard } from '@/components/ScoreBoard'
import { StatsPanel } from '@/components/StatsPanel'
import { EventTimeline } from '@/components/EventTimeline'

/**
 * Page component for viewing a live match simulation.
 *
 * Route: `/match/:id/live`
 * - Fetches match by ID from static data
 * - Displays error message if match not found
 * - Redirects to `/match/:id` if match status is not 'live' (prevents running simulation for non-live matches)
 * - Renders LiveMatchContent with full simulation UI (badge, scoreboard, stats, events, pause/resume button)
 */
export function LiveMatchPage() {
  const { id } = useParams<{ id: string }>()
  const match = matches.find((m) => m.id === id)

  if (!match) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8" data-testid="match-error">
        <Helmet>
          <title>Partido no encontrado - GoalFeed</title>
        </Helmet>
        <p className="text-red-600 dark:text-red-400 text-center text-lg">
          No se encontró el partido solicitado.
        </p>
      </div>
    )
  }

  if (match.status !== MatchStatus.Live) {
    return <Navigate to={`/match/${match.id}`} replace />
  }

  return <LiveMatchContent match={match} />
}

function LiveMatchContent({ match }: { match: (typeof matches)[number] }) {
  const { minute, homeScore, awayScore, stats, feedEvents, status, pause, resume } = useLiveMatch(match)

  const liveMatch = {
    ...match,
    homeScore,
    awayScore,
  }

  const isRunning = status === 'running'
  const isFinished = status === 'finished'

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" data-testid="live-match-page">
      <Helmet>
        <title>
          EN VIVO: {match.homeTeam.name} vs {match.awayTeam.name} | GoalFeed
        </title>
      </Helmet>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold text-white bg-red-600 ${isRunning ? 'animate-pulse' : ''}`}
            data-testid="live-badge"
          >
            EN VIVO
          </span>
          <span className="text-gray-500 dark:text-gray-400" data-testid="match-minute">
            {minute}&apos;
          </span>
        </div>
        {!isFinished && (
          <button
            onClick={isRunning ? pause : resume}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            data-testid="toggle-simulation"
          >
            {isRunning ? 'Pausar simulación' : 'Reanudar simulación'}
          </button>
        )}
      </div>

      <ScoreBoard match={liveMatch} />
      <div aria-live="polite" data-testid="live-stats-region">
        <StatsPanel stats={stats} />
        <EventTimeline events={feedEvents} />
      </div>
    </div>
  )
}
