import { useState, useEffect, useCallback } from 'react'

type Theme = 'dark' | 'light'

function getInitialTheme(): Theme {
  const stored = localStorage.getItem('theme')
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

/**
 * Hook for managing theme state (dark/light mode) with localStorage persistence and OS preference fallback.
 *
 * On initial load, checks localStorage for a stored theme ('dark' | 'light'). If none is found,
 * falls back to the OS prefers-color-scheme media query. The selected theme is applied to
 * document.documentElement by adding/removing the 'dark' class.
 *
 * The theme preference is persisted to localStorage on each toggle, so it survives page reloads.
 * FOUC (Flash of Unstyled Content) is prevented by an inline script in index.html <head> that
 * reads localStorage and applies the 'dark' class synchronously before React hydrates.
 *
 * @returns Object with `theme` ('dark' | 'light') and `toggleTheme` function
 *
 * @example
 * const { theme, toggleTheme } = useTheme()
 * return <button onClick={toggleTheme}>Toggle to {theme === 'dark' ? 'light' : 'dark'} mode</button>
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', next)
      return next
    })
  }, [])

  return { theme, toggleTheme } as const
}
