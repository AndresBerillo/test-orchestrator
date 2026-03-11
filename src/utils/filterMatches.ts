import type { Match } from '@/types'

/**
 * Filters matches by competition.
 *
 * Returns a new array containing only matches that belong to the specified competition.
 * For best performance in React components, wrap the call in useMemo to avoid
 * unnecessary filtering on unrelated re-renders.
 *
 * @param matches - Array of matches to filter.
 * @param competitionId - The competition ID to filter by (e.g., 'liga-profesional', 'copa-libertadores').
 * @returns A new array containing only matches from the specified competition.
 *
 * @example
 * const lipaMatches = filterMatchesByCompetition(allMatches, 'liga-profesional')
 *
 * // In React:
 * const filtered = useMemo(
 *   () => filterMatchesByCompetition(matches, competitionId),
 *   [matches, competitionId]
 * )
 */
export function filterMatchesByCompetition(
  matches: Match[],
  competitionId: string,
): Match[] {
  return matches.filter((m) => m.competitionId === competitionId)
}

/**
 * Display names for each competition, keyed by competition ID.
 * Use this for rendering UI labels that should be user-friendly.
 *
 * @example
 * const displayName = COMPETITION_DISPLAY_NAMES['liga-profesional']
 * // "Liga Profesional Argentina"
 */
export const COMPETITION_DISPLAY_NAMES: Record<string, string> = {
  'liga-profesional': 'Liga Profesional Argentina',
  'copa-libertadores': 'Copa Libertadores',
  'copa-argentina': 'Copa Argentina',
}
