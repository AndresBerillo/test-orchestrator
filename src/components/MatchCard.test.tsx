import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { MatchCard } from './MatchCard'
import { MatchStatus, CompetitionId } from '@/types'
import type { Match } from '@/types'

function buildMatch(overrides: Partial<Match> = {}): Match {
  return {
    id: 'match-test',
    homeTeam: { id: 'home', name: 'Home Team FC', shortName: 'HOM' },
    awayTeam: { id: 'away', name: 'Away United', shortName: 'AWY' },
    homeScore: 0,
    awayScore: 0,
    status: MatchStatus.Upcoming,
    competitionId: CompetitionId.LigaProfesional,
    datetime: '2026-03-14T20:00:00Z',
    venue: 'Test Stadium',
    stats: null,
    events: [],
    ...overrides,
  }
}

function renderCard(match: Match) {
  return render(
    <MemoryRouter>
      <MatchCard match={match} />
    </MemoryRouter>,
  )
}

describe('MatchCard', () => {
  describe('live status', () => {
    it('renders EN VIVO badge, current minute, and live score', () => {
      renderCard(
        buildMatch({
          status: MatchStatus.Live,
          homeScore: 1,
          awayScore: 2,
          currentMinute: 62,
        }),
      )

      expect(screen.getByText('EN VIVO')).toBeInTheDocument()
      expect(screen.getByText("62'")).toBeInTheDocument()
      expect(screen.getByText('1 – 2')).toBeInTheDocument()
    })

    it('links to /match/:id/live', () => {
      renderCard(
        buildMatch({
          id: 'match-live-1',
          status: MatchStatus.Live,
          currentMinute: 30,
        }),
      )

      const link = screen.getByTestId('match-card')
      expect(link).toHaveAttribute('href', '/match/match-live-1/live')
    })
  })

  describe('finished status', () => {
    it('renders FINALIZADO badge and final score', () => {
      renderCard(
        buildMatch({
          status: MatchStatus.Finished,
          homeScore: 2,
          awayScore: 1,
        }),
      )

      expect(screen.getByText('FINALIZADO')).toBeInTheDocument()
      expect(screen.getByText('2 – 1')).toBeInTheDocument()
      expect(screen.queryByText('EN VIVO')).not.toBeInTheDocument()
    })

    it('links to /match/:id', () => {
      renderCard(
        buildMatch({
          id: 'match-fin-1',
          status: MatchStatus.Finished,
        }),
      )

      const link = screen.getByTestId('match-card')
      expect(link).toHaveAttribute('href', '/match/match-fin-1')
    })
  })

  describe('upcoming status', () => {
    it('renders scheduled time and team names, no score', () => {
      renderCard(
        buildMatch({
          status: MatchStatus.Upcoming,
          datetime: '2026-03-14T20:00:00Z',
        }),
      )

      expect(screen.queryByText('EN VIVO')).not.toBeInTheDocument()
      expect(screen.queryByText('FINALIZADO')).not.toBeInTheDocument()
      expect(screen.queryByText('0 – 0')).not.toBeInTheDocument()
      expect(screen.getByText('Home Team FC')).toBeInTheDocument()
      expect(screen.getByText('Away United')).toBeInTheDocument()
    })

    it('links to /match/:id', () => {
      renderCard(
        buildMatch({
          id: 'match-up-1',
          status: MatchStatus.Upcoming,
        }),
      )

      const link = screen.getByTestId('match-card')
      expect(link).toHaveAttribute('href', '/match/match-up-1')
    })
  })

  describe('responsive team names', () => {
    it('renders both full name and short name elements', () => {
      renderCard(buildMatch())

      expect(screen.getByText('Home Team FC')).toBeInTheDocument()
      expect(screen.getByText('HOM')).toBeInTheDocument()
      expect(screen.getByText('Away United')).toBeInTheDocument()
      expect(screen.getByText('AWY')).toBeInTheDocument()
    })
  })
})
