interface StatBarProps {
  label: string
  homeValue: number
  awayValue: number
  isPercentage?: boolean
}

/**
 * Displays a comparative stat bar showing home vs away team values.
 *
 * Bar widths are calculated as percentages. When both values are 0, renders 50%/50%.
 * The away percentage is always 100 - home percentage to ensure they sum to exactly 100%.
 *
 * @param label - The stat name (e.g., "Possession", "Shots")
 * @param homeValue - The home team's stat value
 * @param awayValue - The away team's stat value
 * @param isPercentage - If true, displays values with "%" suffix (for already-percentage values like possession)
 *
 * @example
 * <StatBar label="Possession" homeValue={58} awayValue={42} isPercentage />
 * // Renders: 58% on left, 42% on right, with 58/42 split bar
 *
 * @example
 * <StatBar label="Shots on Target" homeValue={6} awayValue={3} />
 * // Renders: 6 on left, 3 on right, with 67/33 split bar
 */
export function StatBar({ label, homeValue, awayValue, isPercentage = false }: StatBarProps) {
  const total = homeValue + awayValue
  const homePercent = total === 0 ? 50 : Math.round((homeValue / total) * 100)
  const awayPercent = 100 - homePercent

  const homeDisplay = isPercentage ? `${homeValue}%` : homeValue
  const awayDisplay = isPercentage ? `${awayValue}%` : awayValue

  return (
    <div className="mb-3" data-testid="stat-bar">
      <div className="flex justify-between text-sm mb-1">
        <span data-testid="home-value">{homeDisplay}</span>
        <span className="text-gray-500 dark:text-gray-400">{label}</span>
        <span data-testid="away-value">{awayDisplay}</span>
      </div>
      <div className="flex h-2 rounded overflow-hidden bg-gray-200 dark:bg-gray-700">
        <div
          className="bg-blue-500 transition-all"
          style={{ width: `${homePercent}%` }}
          data-testid="home-bar"
        />
        <div
          className="bg-red-500 transition-all"
          style={{ width: `${awayPercent}%` }}
          data-testid="away-bar"
        />
      </div>
    </div>
  )
}
