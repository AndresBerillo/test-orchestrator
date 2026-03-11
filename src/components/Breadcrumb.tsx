import { Link } from 'react-router-dom'
import { getCompetitionName } from '@/utils/competitionName'
import type { CompetitionId } from '@/types'

interface BreadcrumbProps {
  competitionId: CompetitionId
  round?: number
}

/**
 * Breadcrumb navigation component for match detail pages.
 *
 * Renders a semantic breadcrumb trail showing: Home > Competition > Round (if defined)
 *
 * @param competitionId - The competition ID for the match
 * @param round - Optional round/matchday number. When undefined, the "Fecha" segment is omitted
 *
 * @example
 * <Breadcrumb competitionId={CompetitionId.LigaProfesional} round={12} />
 * // Renders: Inicio > Liga Profesional > Fecha 12
 *
 * @example
 * <Breadcrumb competitionId={CompetitionId.CopaLibertadores} />
 * // Renders: Inicio > Libertadores
 */
export function Breadcrumb({ competitionId, round }: BreadcrumbProps) {
  const competitionName = getCompetitionName(competitionId)

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500 dark:text-gray-400 mb-4">
      <ol className="flex items-center gap-1">
        <li>
          <Link to="/" className="hover:text-gray-700 dark:hover:text-gray-200">
            Inicio
          </Link>
        </li>
        <li aria-hidden="true">&gt;</li>
        <li>
          <span>{competitionName}</span>
        </li>
        {round !== undefined && (
          <>
            <li aria-hidden="true">&gt;</li>
            <li>
              <span>Fecha {round}</span>
            </li>
          </>
        )}
      </ol>
    </nav>
  )
}
