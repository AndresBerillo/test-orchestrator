import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

/**
 * 404 Not Found page displayed for invalid routes.
 *
 * Route: * (catch-all for undefined routes)
 *
 * Shows a user-friendly error message in Spanish ('Página no encontrada') with a link
 * back to the home page ('Volver al inicio'). The page styling respects the current
 * theme (light/dark mode).
 *
 * @returns {ReactElement} 404 error page with navigation link
 */
export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Helmet>
        <title>404 - GoalFeed</title>
      </Helmet>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">404</h1>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">Página no encontrada</p>
      <Link
        to="/"
        className="text-blue-600 dark:text-blue-400 hover:underline"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
