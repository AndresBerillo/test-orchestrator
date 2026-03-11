import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { LiveMatchPage } from './LiveMatchPage'
import { act } from '@testing-library/react'

function renderPage(id: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/match/${id}/live`]}>
        <Routes>
          <Route path="/match/:id/live" element={<LiveMatchPage />} />
          <Route path="/match/:id" element={<div data-testid="detail-redirect">Redirected</div>} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  )
}

describe('LiveMatchPage', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('redirects to /match/:id when match status is not live', () => {
    renderPage('match-001') // finished match
    expect(screen.getByTestId('detail-redirect')).toBeInTheDocument()
    expect(screen.queryByTestId('live-match-page')).not.toBeInTheDocument()
  })

  it('redirects for upcoming match', () => {
    renderPage('match-009') // upcoming match
    expect(screen.getByTestId('detail-redirect')).toBeInTheDocument()
  })

  it('renders live match page for a live match', () => {
    renderPage('match-006') // live match, currentMinute: 62
    expect(screen.getByTestId('live-match-page')).toBeInTheDocument()
    expect(screen.getByTestId('live-badge')).toHaveTextContent('EN VIVO')
  })

  it('initializes minute from match.currentMinute', () => {
    renderPage('match-006') // currentMinute: 62
    expect(screen.getByTestId('match-minute')).toHaveTextContent("62'")
  })

  it('shows animate-pulse on EN VIVO badge when running', () => {
    renderPage('match-006')
    expect(screen.getByTestId('live-badge').className).toContain('animate-pulse')
  })

  it('renders ScoreBoard with live scores', () => {
    renderPage('match-006')
    expect(screen.getByTestId('scoreboard')).toBeInTheDocument()
    expect(screen.getByTestId('score')).toBeInTheDocument()
  })

  it('renders StatsPanel', () => {
    renderPage('match-006')
    expect(screen.getByTestId('stats-panel')).toBeInTheDocument()
  })

  it('renders EventTimeline', () => {
    renderPage('match-006')
    expect(screen.getByTestId('event-timeline')).toBeInTheDocument()
  })

  it('shows pause button initially and toggles to resume', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderPage('match-006')

    const button = screen.getByTestId('toggle-simulation')
    expect(button).toHaveTextContent('Pausar simulación')

    await user.click(button)
    expect(button).toHaveTextContent('Reanudar simulación')

    await user.click(button)
    expect(button).toHaveTextContent('Pausar simulación')
  })

  it('pauses simulation — minute does not advance', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderPage('match-006') // currentMinute: 62

    const button = screen.getByTestId('toggle-simulation')
    await user.click(button) // pause

    const minuteBefore = screen.getByTestId('match-minute').textContent

    act(() => { vi.advanceTimersByTime(60_000) })

    expect(screen.getByTestId('match-minute').textContent).toBe(minuteBefore)
  })

  it('advances minute on tick', () => {
    renderPage('match-006') // currentMinute: 62

    act(() => { vi.advanceTimersByTime(30_000) })
    expect(screen.getByTestId('match-minute')).toHaveTextContent("63'")
  })

  it('hides toggle button and removes animate-pulse at minute 90', () => {
    renderPage('match-008') // currentMinute: 88

    act(() => { vi.advanceTimersByTime(30_000) }) // 89
    expect(screen.getByTestId('toggle-simulation')).toBeInTheDocument()

    act(() => { vi.advanceTimersByTime(30_000) }) // 90
    expect(screen.queryByTestId('toggle-simulation')).not.toBeInTheDocument()
    expect(screen.getByTestId('live-badge').className).not.toContain('animate-pulse')
  })

  it('shows error for non-existent match', () => {
    renderPage('non-existent')
    expect(screen.getByTestId('match-error')).toBeInTheDocument()
  })

  it('clears interval on unmount', () => {
    const { unmount } = renderPage('match-006')
    unmount()
    // No error from state updates after unmount
    act(() => { vi.advanceTimersByTime(60_000) })
  })
})
