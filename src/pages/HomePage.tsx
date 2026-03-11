import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { CompetitionId } from '@/types'
import type { CompetitionFilter as CompetitionFilterType } from '@/types'
import { useMatches } from '@/hooks/useMatches'
import { filterMatchesByCompetition, COMPETITION_DISPLAY_NAMES } from '@/utils/filterMatches'
import { CompetitionFilter } from '@/components/CompetitionFilter'
import { MatchGroup } from '@/components/MatchGroup'
import { SkeletonMatchCard } from '@/components/SkeletonMatchCard'

const COMPETITION_ORDER = [
  CompetitionId.LigaProfesional,
  CompetitionId.CopaLibertadores,
  CompetitionId.CopaArgentina,
] as const

export function HomePage() {
  const { matches, isLoading } = useMatches()
  const [activeFilter, setActiveFilter] = useState<CompetitionFilterType>('all')

  const groupedMatches = useMemo(
    () =>
      COMPETITION_ORDER.filter(
        (id) => activeFilter === 'all' || id === activeFilter,
      ).map((id) => ({
        id,
        title: COMPETITION_DISPLAY_NAMES[id],
        matches: filterMatchesByCompetition(matches, id),
      })),
    [matches, activeFilter],
  )

  const hasMatches = groupedMatches.some((g) => g.matches.length > 0)

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <Helmet>
        <title>GoalFeed | Resultados de Fútbol Argentino</title>
      </Helmet>

      <CompetitionFilter activeFilter={activeFilter} onFilter={setActiveFilter} />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <SkeletonMatchCard key={i} />
          ))}
        </div>
      ) : hasMatches ? (
        <div className="flex flex-col gap-6">
          {groupedMatches.map((group) => (
            <MatchGroup
              key={group.id}
              title={group.title}
              matches={group.matches}
            />
          ))}
        </div>
      ) : (
        <p
          data-testid="empty-state"
          className="py-12 text-center text-gray-500 dark:text-gray-400"
        >
          No hay partidos disponibles para esta competición.
        </p>
      )}
    </div>
  )
}
