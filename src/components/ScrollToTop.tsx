import { useEffect, useState } from 'react'

const SCROLL_THRESHOLD = 300

/**
 * ScrollToTop Button Component
 *
 * Renders a floating button that appears when the user scrolls down the page
 * (scrollY >= 300px). Clicking the button smoothly scrolls the page back to the top.
 *
 * **Visibility**: Hidden when scrollY < 300, fixed at bottom-right when scrollY >= 300
 * **Behavior**: Smooth scroll animation on click
 * **Accessibility**: aria-label "Volver al inicio" (Spanish: "Back to top"), with decorative SVG marked aria-hidden
 * **Performance**: Uses `passive: true` listener to avoid blocking scrolling
 *
 * @example
 * ```tsx
 * import { ScrollToTop } from '@/components/ScrollToTop'
 *
 * export function App() {
 *   return (
 *     <>
 *       {/* ... page content ... */}
 *       <ScrollToTop />
 *     </>
 *   )
 * }
 * ```
 *
 * @returns React element with button or null if not visible
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY >= SCROLL_THRESHOLD)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver al inicio"
      data-testid="scroll-to-top"
      className="fixed z-50 rounded-full bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700 transition-colors"
      style={{ bottom: '1.5rem', right: '1.5rem' }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  )
}
