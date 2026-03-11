import { StatBar } from './StatBar'
import type { MatchStats } from '@/types'

interface StatsPanelProps {
  stats: MatchStats
}

/**
 * Displays aggregated match statistics in a grid of 7 StatBar rows.
 *
 * Shows: possession (%), shots total, shots on target, corners, fouls, yellow cards, red cards.
 * All values are shown as home vs away comparisons.
 *
 * @param stats - The MatchStats object containing arrays indexed by team: [homeTeam, awayTeam]
 *
 * @example
 * <StatsPanel stats={match.stats} />
 * // Renders a card with 7 stat bar rows comparing home and away teams
 */
export function StatsPanel({ stats }: StatsPanelProps) {
  const awayPossession = 100 - stats.possession

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 mt-4" data-testid="stats-panel">
      <h2 className="text-lg font-semibold mb-4">Estadísticas</h2>
      <StatBar label="Posesión" homeValue={stats.possession} awayValue={awayPossession} isPercentage />
      <StatBar label="Tiros totales" homeValue={stats.shotsTotal[0]} awayValue={stats.shotsTotal[1]} />
      <StatBar label="Tiros al arco" homeValue={stats.shotsOnTarget[0]} awayValue={stats.shotsOnTarget[1]} />
      <StatBar label="Córners" homeValue={stats.corners[0]} awayValue={stats.corners[1]} />
      <StatBar label="Faltas" homeValue={stats.fouls[0]} awayValue={stats.fouls[1]} />
      <StatBar label="Tarjetas amarillas" homeValue={stats.yellowCards[0]} awayValue={stats.yellowCards[1]} />
      <StatBar label="Tarjetas rojas" homeValue={stats.redCards[0]} awayValue={stats.redCards[1]} />
    </div>
  )
}
