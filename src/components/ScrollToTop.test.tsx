import { render, screen, fireEvent, act } from '@testing-library/react'
import { ScrollToTop } from './ScrollToTop'

describe('ScrollToTop', () => {
  let scrollY: number

  beforeEach(() => {
    scrollY = 0
    Object.defineProperty(window, 'scrollY', {
      get: () => scrollY,
      configurable: true,
    })
    window.scrollTo = vi.fn()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  function setScrollY(value: number) {
    scrollY = value
    fireEvent.scroll(window)
  }

  it('is not rendered when scrollY < 300', () => {
    render(<ScrollToTop />)
    expect(screen.queryByTestId('scroll-to-top')).not.toBeInTheDocument()
  })

  it('is rendered when scrollY >= 300', () => {
    render(<ScrollToTop />)
    act(() => setScrollY(300))
    expect(screen.getByTestId('scroll-to-top')).toBeInTheDocument()
  })

  it('is rendered when scrollY > 300', () => {
    render(<ScrollToTop />)
    act(() => setScrollY(500))
    expect(screen.getByTestId('scroll-to-top')).toBeInTheDocument()
  })

  it('hides when scrolling back below 300', () => {
    render(<ScrollToTop />)
    act(() => setScrollY(400))
    expect(screen.getByTestId('scroll-to-top')).toBeInTheDocument()

    act(() => setScrollY(100))
    expect(screen.queryByTestId('scroll-to-top')).not.toBeInTheDocument()
  })

  it('has aria-label "Volver al inicio"', () => {
    render(<ScrollToTop />)
    act(() => setScrollY(300))
    expect(screen.getByTestId('scroll-to-top')).toHaveAttribute('aria-label', 'Volver al inicio')
  })

  it('is fixed at bottom-right', () => {
    render(<ScrollToTop />)
    act(() => setScrollY(300))
    const button = screen.getByTestId('scroll-to-top')
    expect(button.className).toContain('fixed')
    expect(button.style.bottom).toBe('1.5rem')
    expect(button.style.right).toBe('1.5rem')
  })

  it('scrolls to top when clicked', () => {
    render(<ScrollToTop />)
    act(() => setScrollY(500))
    fireEvent.click(screen.getByTestId('scroll-to-top'))
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('cleans up scroll listener on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<ScrollToTop />)
    unmount()
    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function))
  })
})
