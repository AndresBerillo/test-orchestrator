import type { Match } from '@/types'
import { MatchStatus } from '@/types'

interface ScoreBoardProps {
  match: Match
}

/**
 * Displays the match score or scheduled time, depending on match status.
 *
 * For finished/live matches: shows home team, final/live score, and away team
 * For upcoming matches: shows home team, scheduled time, and away team
 *
 * @param match - The match data object
 *
 * @example
 * <ScoreBoard match={finishedMatch} /> // Renders: "Team A 2 – 1 Team B"
 *
 * @example
 * <ScoreBoard match={upcomingMatch} /> // Renders: "Team A 14:30 Team B"
 */
export function ScoreBoard({ match }: ScoreBoardProps) {
  const { homeTeam, awayTeam, homeScore, awayScore, status, datetime } = match
  const showScore = status === MatchStatus.Finished || status === MatchStatus.Live

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-center" data-testid="scoreboard">
      <div className="flex items-center justify-center gap-6">
        <span className="text-lg font-semibold flex-1 text-right" data-testid="home-team">
          {homeTeam.name}
        </span>
        <div className="text-center min-w-[80px]">
          {showScore ? (
            <span className="text-3xl font-bold" data-testid="score">
              {homeScore} – {awayScore}
            </span>
          ) : (
            <span className="text-lg text-gray-500 dark:text-gray-400" data-testid="scheduled-time">
              {new Date(datetime).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          )}
        </div>
        <span className="text-lg font-semibold flex-1 text-left" data-testid="away-team">
          {awayTeam.name}
        </span>
      </div>
    </div>
  )
}
