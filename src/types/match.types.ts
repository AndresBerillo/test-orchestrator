export enum CompetitionId {
  LigaProfesional = 'liga-profesional',
  CopaLibertadores = 'copa-libertadores',
  CopaArgentina = 'copa-argentina',
}

export enum MatchStatus {
  Upcoming = 'upcoming',
  Live = 'live',
  Finished = 'finished',
}

export type CompetitionFilter = CompetitionId | 'all'

export interface Team {
  id: string
  name: string
  shortName: string
}

export interface MatchStats {
  possession: number
  shotsTotal: [number, number]
  shotsOnTarget: [number, number]
  corners: [number, number]
  fouls: [number, number]
  yellowCards: [number, number]
  redCards: [number, number]
}

export type MatchEventType = 'goal' | 'yellow' | 'red' | 'substitution'

export interface MatchEvent {
  minute: number
  type: MatchEventType
  player: string
  playerOut?: string
  side: 'home' | 'away'
}

export interface Match {
  id: string
  homeTeam: Team
  awayTeam: Team
  homeScore: number
  awayScore: number
  status: MatchStatus
  competitionId: CompetitionId
  datetime: string
  venue: string
  round?: number
  currentMinute?: number
  stats: MatchStats | null
  events: MatchEvent[]
}
