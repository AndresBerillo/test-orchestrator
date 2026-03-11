/**
 * Animated skeleton placeholder for a match card.
 *
 * Displays a loading animation with the same layout structure as MatchCard
 * while data is being fetched. Uses Tailwind's `animate-pulse` class for
 * smooth, CSS-based pulsing effect.
 *
 * @returns {JSX.Element} Skeleton placeholder div with animated gray blocks
 *
 * @example
 * {isLoading && <SkeletonMatchCard />}
 * {!isLoading && <MatchCard match={match} />}
 */
export function SkeletonMatchCard() {
  return (
    <div
      data-testid="skeleton-match-card"
      className="animate-pulse rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
        <div className="h-6 w-12 rounded bg-gray-200 dark:bg-gray-700" />
      </div>
    </div>
  )
}
