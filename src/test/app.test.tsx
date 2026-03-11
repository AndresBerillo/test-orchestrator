import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Routing', () => {
  it('renders HomePage at /', () => {
    renderApp('/')
    expect(screen.getAllByTestId('skeleton-match-card').length).toBeGreaterThan(0)
  })

  it('renders MatchDetailPage at /match/:id', () => {
    renderApp('/match/match-001')
    expect(screen.getByTestId('scoreboard')).toBeInTheDocument()
  })

  it('renders LiveMatchPage at /match/:id/live', () => {
    renderApp('/match/match-006/live')
    expect(screen.getByTestId('live-match-page')).toBeInTheDocument()
  })

  it('renders NotFoundPage for unknown routes', () => {
    renderApp('/unknown-route')
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Página no encontrada')).toBeInTheDocument()
  })

  it('NotFoundPage has a link back to home', () => {
    renderApp('/unknown-route')
    const link = screen.getByRole('link', { name: /Volver al inicio/ })
    expect(link).toHaveAttribute('href', '/')
  })
})

describe('Header', () => {
  it('logo is a Link to /', () => {
    renderApp('/match/1')
    const logo = screen.getByRole('link', { name: 'GoalFeed' })
    expect(logo).toHaveAttribute('href', '/')
  })
})

describe('Dark mode', () => {
  it('defaults to light mode when OS prefers light', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
    renderApp('/')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('defaults to dark mode when OS prefers dark', () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
    renderApp('/')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('respects stored "dark" preference', () => {
    localStorage.setItem('theme', 'dark')
    renderApp('/')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('respects stored "light" preference', () => {
    localStorage.setItem('theme', 'light')
    renderApp('/')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('toggles from light to dark: saves to localStorage, shows sun icon', async () => {
    localStorage.setItem('theme', 'light')
    renderApp('/')
    const toggle = screen.getByRole('button', { name: 'Activar modo oscuro' })
    await userEvent.click(toggle)

    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Activar modo claro' })).toBeInTheDocument()
  })

  it('toggles from dark to light: saves to localStorage, shows moon icon', async () => {
    localStorage.setItem('theme', 'dark')
    renderApp('/')
    const toggle = screen.getByRole('button', { name: 'Activar modo claro' })
    await userEvent.click(toggle)

    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(screen.getByRole('button', { name: 'Activar modo oscuro' })).toBeInTheDocument()
  })
})

describe('Layout', () => {
  it('renders Header and Footer on all pages', () => {
    renderApp('/')
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('HelmetProvider wraps the app and processes Helmet tags', async () => {
    renderApp('/')
    await vi.waitFor(() => {
      expect(document.title).toBe('GoalFeed | Resultados de Fútbol Argentino')
    })
  })
})
