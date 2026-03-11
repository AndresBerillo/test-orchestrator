import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { CompetitionId, MatchStatus } from '@/types'
import type { Match } from '@/types'
import { HomePage } from './HomePage'
import * as useMatchesModule from '@/hooks/useMatches'

function renderHomePage() {
  return render(
    <HelmetProvider>
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    </HelmetProvider>,
  )
}

async function loadHomePage() {
  renderHomePage()
  await act(async () => {
    vi.advanceTimersByTime(400)
  })
}

describe('HomePage', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('shows 6 skeleton cards while loading', () => {
    renderHomePage()

    const skeletons = screen.getAllByTestId('skeleton-match-card')
    expect(skeletons).toHaveLength(6)
    expect(screen.queryByTestId('match-card')).not.toBeInTheDocument()
  })

  it('shows grouped matches after loading', async () => {
    await loadHomePage()

    const matchCards = screen.getAllByTestId('match-card')
    expect(matchCards).toHaveLength(15)
    expect(screen.queryByTestId('skeleton-match-card')).not.toBeInTheDocument()

    const headers = screen.getAllByRole('heading', { level: 2 })
    expect(headers[0]).toHaveTextContent('Liga Profesional Argentina')
    expect(headers[1]).toHaveTextContent('Copa Libertadores')
    expect(headers[2]).toHaveTextContent('Copa Argentina')
  })

  it('defaults to "Todas" active tab showing all groups', async () => {
    await loadHomePage()

    const allTab = screen.getByTestId('filter-tab-all')
    expect(allTab.className).toContain('bg-blue-600')

    const headers = screen.getAllByRole('heading', { level: 2 })
    expect(headers).toHaveLength(3)
  })

  it('filters to Liga Pro matches only', async () => {
    await loadHomePage()

    fireEvent.click(screen.getByTestId('filter-tab-liga-profesional'))

    const headers = screen.getAllByRole('heading', { level: 2 })
    expect(headers).toHaveLength(1)
    expect(headers[0]).toHaveTextContent('Liga Profesional Argentina')
  })

  it('filters to Libertadores matches only', async () => {
    await loadHomePage()

    fireEvent.click(screen.getByTestId('filter-tab-copa-libertadores'))

    const headers = screen.getAllByRole('heading', { level: 2 })
    expect(headers).toHaveLength(1)
    expect(headers[0]).toHaveTextContent('Copa Libertadores')
  })

  it('filters to Copa ARG matches only', async () => {
    await loadHomePage()

    fireEvent.click(screen.getByTestId('filter-tab-copa-argentina'))

    const headers = screen.getAllByRole('heading', { level: 2 })
    expect(headers).toHaveLength(1)
    expect(headers[0]).toHaveTextContent('Copa Argentina')
  })

  it('restores all groups when clicking Todas after a filter', async () => {
    await loadHomePage()

    fireEvent.click(screen.getByTestId('filter-tab-liga-profesional'))
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)

    fireEvent.click(screen.getByTestId('filter-tab-all'))
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3)
  })

  it('shows empty state when active filter returns zero matches', async () => {
    const onlyLigaMatch: Match = {
      id: 'only-liga',
      homeTeam: { id: 't1', name: 'Team A', shortName: 'TEA' },
      awayTeam: { id: 't2', name: 'Team B', shortName: 'TEB' },
      homeScore: 1,
      awayScore: 0,
      status: MatchStatus.Finished,
      competitionId: CompetitionId.LigaProfesional,
      datetime: '2025-03-15T20:00:00Z',
      venue: 'Estadio Test',
      stats: null,
      events: [],
    }

    vi.spyOn(useMatchesModule, 'useMatches').mockReturnValue({
      matches: [onlyLigaMatch],
      isLoading: false,
    })

    render(
      <HelmetProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </HelmetProvider>,
    )

    expect(screen.queryByTestId('empty-state')).not.toBeInTheDocument()

    fireEvent.click(screen.getByTestId('filter-tab-copa-libertadores'))

    expect(screen.getByTestId('empty-state')).toHaveTextContent(
      'No hay partidos disponibles para esta competición.',
    )
  })

  it('resets filter to Todas on remount (simulating navigation return)', async () => {
    const { unmount } = renderHomePage()

    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    fireEvent.click(screen.getByTestId('filter-tab-copa-libertadores'))
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)

    unmount()

    render(
      <HelmetProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </HelmetProvider>,
    )

    await act(async () => {
      vi.advanceTimersByTime(400)
    })

    const allTab = screen.getByTestId('filter-tab-all')
    expect(allTab.className).toContain('bg-blue-600')
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(3)
  })
})
