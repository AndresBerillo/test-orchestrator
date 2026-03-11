import { render, screen, act, cleanup } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { HomePage } from '@/pages/HomePage'
import { MatchDetailPage } from '@/pages/MatchDetailPage'
import { LiveMatchPage } from '@/pages/LiveMatchPage'
import App from '@/App'

function renderPage(route: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[route]}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/match/:id" element={<MatchDetailPage />} />
          <Route path="/match/:id/live" element={<LiveMatchPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  )
}

describe('SEO - Page Titles', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    // Clear any persisted title from previous tests
    document.title = ''
    const existingTitle = document.querySelector('title')
    if (existingTitle) existingTitle.remove()
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('HomePage has title "GoalFeed | Resultados de Fútbol Argentino"', async () => {
    renderPage('/')
    await act(async () => { vi.advanceTimersByTime(400) })

    const titleEl = document.querySelector('title')
    expect(titleEl?.textContent).toBe('GoalFeed | Resultados de Fútbol Argentino')
  })

  it('finished MatchDetailPage has title "{Home} {homeScore}-{awayScore} {Away} | GoalFeed"', async () => {
    renderPage('/match/match-001') // Boca 2-1 River, finished
    await act(async () => { vi.advanceTimersByTime(100) })

    const titleEl = document.querySelector('title')
    expect(titleEl?.textContent).toBe('Boca Juniors 2-1 River Plate | GoalFeed')
  })

  it('upcoming MatchDetailPage has title "{Home} vs {Away} | {datetime} | GoalFeed"', async () => {
    renderPage('/match/match-011') // Boca vs Palmeiras, upcoming
    await act(async () => { vi.advanceTimersByTime(100) })

    const titleEl = document.querySelector('title')
    expect(titleEl?.textContent).toMatch(/Boca Juniors vs Palmeiras .+ GoalFeed/)
  })

  it('LiveMatchPage has title "EN VIVO: {Home} vs {Away} | GoalFeed"', async () => {
    renderPage('/match/match-006/live') // Defensa y Justicia vs Lanús, live
    await act(async () => { vi.advanceTimersByTime(100) })

    expect(screen.getByTestId('live-match-page')).toBeInTheDocument()
    const titleEl = document.querySelector('title')
    expect(titleEl?.textContent).toBe('EN VIVO: Defensa y Justicia vs Lanús | GoalFeed')
  })
})

describe('Accessibility', () => {
  afterEach(() => {
    cleanup()
  })

  it('LiveMatchPage has aria-live="polite" on live stats region', () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/match/match-006/live']}>
          <Routes>
            <Route path="/match/:id/live" element={<LiveMatchPage />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    )

    const liveRegion = screen.getByTestId('live-stats-region')
    expect(liveRegion).toHaveAttribute('aria-live', 'polite')
  })

  it('App has semantic <header>, <main>, <footer> elements', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    expect(document.querySelector('header')).toBeInTheDocument()
    expect(document.querySelector('main')).toBeInTheDocument()
    expect(document.querySelector('footer')).toBeInTheDocument()
  })

  it('Header icons have aria-hidden="true"', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    const svgs = document.querySelectorAll('header svg')
    svgs.forEach((svg) => {
      expect(svg).toHaveAttribute('aria-hidden', 'true')
    })
  })

  it('theme toggle button has aria-label', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    const button = screen.getByLabelText(/Activar modo/)
    expect(button).toBeInTheDocument()
  })
})
