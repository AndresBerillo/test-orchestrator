import { Link } from 'react-router-dom'
import type { Match } from '@/types'
import { MatchStatus } from '@/types'
import { formatMatchTime } from '@/utils/formatMatchTime'

interface MatchCardProps {
  match: Match
}

/**
 * Responsive team name component that displays full name on tablet+ and short name on mobile.
 *
 * Uses CSS media queries for responsive display:
 * - Mobile (<sm): Shows shortName (typically 3 chars)
 * - Tablet+ (≥sm): Shows full name
 *
 * @param {Object} props - Component props
 * @param {string} props.name - Full team name (e.g., "River Plate")
 * @param {string} props.shortName - Short team name (e.g., "RP")
 * @returns {JSX.Element} Responsive team name span
 */
function TeamName({ name, shortName }: { name: string; shortName: string }) {
  return (
    <>
      <span className="hidden sm:inline">{name}</span>
      <span className="sm:hidden">{shortName}</span>
    </>
  )
}

/**
 * Displays a single match card with status-specific rendering.
 *
 * Renders three status variants:
 * - **Live**: Pulsing red "EN VIVO" badge, current minute, and live score
 * - **Finished**: "FINALIZADO" badge and final score
 * - **Upcoming**: Scheduled match time only
 *
 * Team names are responsive: full name on tablet+, short name on mobile.
 *
 * Navigation:
 * - Live matches link to `/match/:id/live`
 * - Finished/Upcoming matches link to `/match/:id`
 *
 * @param {MatchCardProps} props - Component props
 * @param {Match} props.match - Match data object
 * @returns {JSX.Element} Clickable match card wrapped in a Link
 *
 * @example
 * <MatchCard match={matchData} />
 *
 * @note Match IDs should be validated if sourced from API/URL parameters
 * to prevent path traversal or open redirect attacks.
 */
export function MatchCard({ match }: MatchCardProps) {
  const { homeTeam, awayTeam, homeScore, awayScore, status, id } = match
  const isLive = status === MatchStatus.Live
  const isFinished = status === MatchStatus.Finished
  const linkTo = isLive ? `/match/${id}/live` : `/match/${id}`

  return (
    <Link
      to={linkTo}
      className="block rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-750"
      data-testid="match-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1 min-w-0">
          <span className="font-medium truncate">
            <TeamName name={homeTeam.name} shortName={homeTeam.shortName} />
          </span>
          <span className="font-medium truncate">
            <TeamName name={awayTeam.name} shortName={awayTeam.shortName} />
          </span>
        </div>

        <div className="flex flex-col items-end gap-1 ml-4 shrink-0">
          {isLive && (
            <>
              <span className="inline-flex items-center rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white animate-pulse">
                EN VIVO
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {formatMatchTime(match.currentMinute)}
              </span>
              <span className="text-sm font-semibold">
                {homeScore} – {awayScore}
              </span>
            </>
          )}

          {isFinished && (
            <>
              <span className="inline-flex items-center rounded-full bg-gray-500 px-2 py-0.5 text-xs font-bold text-white">
                FINALIZADO
              </span>
              <span className="text-sm font-semibold">
                {homeScore} – {awayScore}
              </span>
            </>
          )}

          {status === MatchStatus.Upcoming && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(match.datetime).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
