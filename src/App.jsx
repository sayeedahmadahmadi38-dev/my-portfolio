import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider'
import ProtectedRoute from './components/ProtectedRoute'

const pageModules = import.meta.glob('./pages/*.jsx')

const Home = lazy(pageModules['./pages/Home.jsx'])
const AdminLogin = lazy(pageModules['./pages/AdminLogin.jsx'])
const AdminDashboard = lazy(pageModules['./pages/AdminDashboard.jsx'])

const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white/60 px-5 py-3 shadow-sm backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-900/70 dark:text-slate-200">
      <div className="h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
      <span className="text-sm text-slate-500 dark:text-slate-300">Loading...</span>
    </div>
  </div>
)

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <div className="min-h-screen bg-gradient-to-br from-white via-slate-50/80 to-white dark:bg-none">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
