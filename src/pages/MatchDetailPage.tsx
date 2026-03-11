import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import { matches } from '@/data/matches'
import { MatchStatus } from '@/types'
import { Breadcrumb } from '@/components/Breadcrumb'
import { ScoreBoard } from '@/components/ScoreBoard'
import { StatsPanel } from '@/components/StatsPanel'
import { EventTimeline } from '@/components/EventTimeline'

export function MatchDetailPage() {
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

  const isUpcoming = match.status === MatchStatus.Upcoming
  const isFinished = match.status === MatchStatus.Finished
  const showStats = !isUpcoming && match.stats !== null

  const pageTitle = isFinished || match.status === MatchStatus.Live
    ? `${match.homeTeam.name} ${match.homeScore}-${match.awayScore} ${match.awayTeam.name} | GoalFeed`
    : `${match.homeTeam.name} vs ${match.awayTeam.name} | ${new Date(match.datetime).toLocaleString('es-AR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} | GoalFeed`

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>

      <Breadcrumb competitionId={match.competitionId} round={match.round} />
      <ScoreBoard match={match} />

      {showStats && match.stats ? (
        <StatsPanel stats={match.stats} />
      ) : isUpcoming ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 mt-4 text-center" data-testid="stats-placeholder">
          <p className="text-gray-500 dark:text-gray-400">
            Las estadísticas estarán disponibles cuando el partido comience
          </p>
        </div>
      ) : null}

      {!isUpcoming && match.events.length > 0 && (
        <EventTimeline events={match.events} />
      )}
    </div>
  )
}
