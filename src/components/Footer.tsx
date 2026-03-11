/**
 * Application footer with copyright information.
 *
 * Displays the GoalFeed branding and current year copyright. The footer
 * is sticky at the bottom of the page and adapts to light/dark theme.
 *
 * @returns {ReactElement} Footer element
 */
export function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
        GoalFeed &copy; {new Date().getFullYear()}
      </div>
    </footer>
  )
}
