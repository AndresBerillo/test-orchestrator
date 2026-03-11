import { CompetitionId } from '@/types'

const competitionNames: Record<CompetitionId, string> = {
  [CompetitionId.LigaProfesional]: 'Liga Profesional',
  [CompetitionId.CopaLibertadores]: 'Libertadores',
  [CompetitionId.CopaArgentina]: 'Copa Argentina',
}

/**
 * Maps a CompetitionId enum to a display name string for UI rendering.
 *
 * @param id - The CompetitionId enum value
 * @returns The human-readable competition name
 *
 * @example
 * getCompetitionName(CompetitionId.LigaProfesional) // "Liga Profesional"
 * getCompetitionName(CompetitionId.CopaLibertadores) // "Libertadores"
 */
export function getCompetitionName(id: CompetitionId): string {
  return competitionNames[id]
}
