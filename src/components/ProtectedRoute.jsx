import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getAuthInstance, isFirebaseConfigured } from '../services/firebase'

const ProtectedRoute = ({ children }) => {
  const [checking, setChecking] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    let active = true
    let unsubscribe = null

    const checkAuth = async () => {
      try {
        if (!isFirebaseConfigured()) {
          if (active) { setChecking(false); setIsAuthenticated(false) }
          return
        }
        const auth = await getAuthInstance()
        if (!auth) {
          if (active) { setChecking(false); setIsAuthenticated(false) }
          return
        }
        const { onAuthStateChanged } = await import('firebase/auth')
        unsubscribe = onAuthStateChanged(auth, (user) => {
          if (active) { setIsAuthenticated(Boolean(user)); setChecking(false) }
        })
      } catch {
        if (active) { setChecking(false); setIsAuthenticated(false) }
      }
    }

    checkAuth()
    return () => {
      active = false
      if (unsubscribe) unsubscribe()
    }
  }, [])

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white/60 px-5 py-3 shadow-sm backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200">
          <div className="h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
          <span className="text-sm">Verifying...</span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) return <Navigate to="/admin/login" replace />

  return children
}

export default ProtectedRoute
