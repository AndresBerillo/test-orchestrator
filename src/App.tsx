import { Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { useTheme } from '@/hooks/useTheme'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HomePage } from '@/pages/HomePage'
import { MatchDetailPage } from '@/pages/MatchDetailPage'
import { LiveMatchPage } from '@/pages/LiveMatchPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ScrollToTop } from '@/components/ScrollToTop'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <HelmetProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/match/:id" element={<MatchDetailPage />} />
          <Route path="/match/:id/live" element={<LiveMatchPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
      </div>
    </HelmetProvider>
  )
}

export default App
