import type { Match } from '@/types'
import { MatchCard } from './MatchCard'

interface MatchGroupProps {
  title: string
  matches: Match[]
}

/**
 * Renders a competition group section with a title and list of match cards.
 *
 * Returns null if the matches array is empty, preventing empty sections
 * from rendering on the page.
 *
 * @param {MatchGroupProps} props - Component props
 * @param {string} props.title - Section title (e.g., "Liga Profesional Argentina")
 * @param {Match[]} props.matches - Array of matches to display
 * @returns {JSX.Element | null} Rendered section or null if no matches
 *
 * @example
 * <MatchGroup
 *   title="Copa Libertadores"
 *   matches={libertadoresMatches}
 * />
 */
export function MatchGroup({ title, matches }: MatchGroupProps) {
  if (matches.length === 0) return null

  return (
    <section>
      <h2 className="mb-3 text-lg font-bold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <div className="flex flex-col gap-2">
        {matches.map((match) => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </section>
  )
}
