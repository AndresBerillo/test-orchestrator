import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { MatchDetailPage } from './MatchDetailPage'

function renderPage(id: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/match/${id}`]}>
        <Routes>
          <Route path="/match/:id" element={<MatchDetailPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  )
}

describe('MatchDetailPage', () => {
  describe('finished match (match-001)', () => {
    it('renders ScoreBoard with home/away names and final score', () => {
      renderPage('match-001')

      expect(screen.getByTestId('home-team')).toHaveTextContent('Boca Juniors')
      expect(screen.getByTestId('away-team')).toHaveTextContent('River Plate')
      expect(screen.getByTestId('score')).toHaveTextContent('2 – 1')
    })

    it('renders StatsPanel with exactly 7 StatBar rows', () => {
      renderPage('match-001')

      const statsPanel = screen.getByTestId('stats-panel')
      const statBars = within(statsPanel).getAllByTestId('stat-bar')
      expect(statBars).toHaveLength(7)
    })

    it('renders EventTimeline with events in ascending minute order', () => {
      renderPage('match-001')

      const timeline = screen.getByTestId('event-timeline')
      const events = within(timeline).getAllByTestId('event-item')
      expect(events).toHaveLength(4)

      expect(events[0]).toHaveTextContent("23'")
      expect(events[1]).toHaveTextContent("55'")
      expect(events[2]).toHaveTextContent("78'")
      expect(events[3]).toHaveTextContent("80'")
    })

    it('renders breadcrumb with round', () => {
      renderPage('match-001')

      expect(screen.getByText('Inicio')).toBeInTheDocument()
      expect(screen.getByText('Liga Profesional')).toBeInTheDocument()
      expect(screen.getByText('Fecha 1')).toBeInTheDocument()
    })
  })

  describe('upcoming match (match-011 — Copa Libertadores, no round)', () => {
    it('shows team names and scheduled time, no score', () => {
      renderPage('match-011')

      expect(screen.getByTestId('home-team')).toHaveTextContent('Boca Juniors')
      expect(screen.getByTestId('away-team')).toHaveTextContent('Palmeiras')
      expect(screen.getByTestId('scheduled-time')).toBeInTheDocument()
      expect(screen.queryByTestId('score')).not.toBeInTheDocument()
    })

    it('does NOT render StatsPanel and shows placeholder text', () => {
      renderPage('match-011')

      expect(screen.queryByTestId('stats-panel')).not.toBeInTheDocument()
      expect(screen.getByTestId('stats-placeholder')).toHaveTextContent(
        'Las estadísticas estarán disponibles cuando el partido comience',
      )
    })

    it('renders breadcrumb without round segment', () => {
      renderPage('match-011')

      expect(screen.getByText('Inicio')).toBeInTheDocument()
      expect(screen.getByText('Libertadores')).toBeInTheDocument()
      expect(screen.queryByText(/Fecha/)).not.toBeInTheDocument()
    })
  })

  describe('invalid match ID', () => {
    it('shows inline error message without throwing', () => {
      renderPage('non-existent-id')

      expect(screen.getByTestId('match-error')).toBeInTheDocument()
      expect(screen.getByText('No se encontró el partido solicitado.')).toBeInTheDocument()
    })

    it('does not render ScoreBoard or StatsPanel', () => {
      renderPage('non-existent-id')

      expect(screen.queryByTestId('scoreboard')).not.toBeInTheDocument()
      expect(screen.queryByTestId('stats-panel')).not.toBeInTheDocument()
    })
  })

  describe('breadcrumb variations', () => {
    it("shows 'Inicio > Liga Profesional > Fecha 1' for match-001", () => {
      renderPage('match-001')
      expect(screen.getByText('Liga Profesional')).toBeInTheDocument()
      expect(screen.getByText('Fecha 1')).toBeInTheDocument()
    })

    it("shows 'Inicio > Libertadores' without Fecha for match-011 (no round)", () => {
      renderPage('match-011')
      expect(screen.getByText('Libertadores')).toBeInTheDocument()
      expect(screen.queryByText(/Fecha/)).not.toBeInTheDocument()
    })
  })
})
