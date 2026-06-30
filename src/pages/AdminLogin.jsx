import { motion } from 'framer-motion'
import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { getAuthInstance, isFirebaseConfigured } from '../services/firebase'
import { resetAdminPassword, signInAdmin } from '../services/adminService'

const AdminLogin = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [resetEmail, setResetEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let active = true
    let unsubscribe = null
    const initAuthListener = async () => {
      try {
        if (!isFirebaseConfigured()) return
        const auth = await getAuthInstance()
        if (!auth || !active) return
        const { onAuthStateChanged } = await import('firebase/auth')
        unsubscribe = onAuthStateChanged(auth, user => {
          if (active && user) navigate('/admin', { replace: true })
        })
      } catch {}
    }
    initAuthListener()
    return () => { active = false; if (unsubscribe) unsubscribe() }
  }, [navigate])

  const handleChange = e => { const { name, value } = e.target; setForm(prev => ({ ...prev, [name]: value })) }

  const handleLogin = async e => {
    e.preventDefault(); setLoading(true); setError(''); setSuccess('')
    try { await signInAdmin(form.email, form.password); navigate('/admin', { replace: true }) }
    catch (loginError) { setError(loginError.message || 'Unable to sign in. Check your credentials.') }
    finally { setLoading(false) }
  }

  const handleReset = async e => {
    e.preventDefault(); setLoading(true); setError(''); setSuccess('')
    try { await resetAdminPassword(resetEmail); setSuccess('Password reset email sent. Check your inbox.') }
    catch (resetError) { setError(resetError.message || 'Unable to send reset email.') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen px-4 pb-12 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/40 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/15 dark:text-indigo-300">
              <ShieldCheck size={12} />
              Admin Access
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Sign in
            </h1>
          </div>
          <ThemeToggle />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm mx-auto max-w-md dark:hover:border-slate-600 dark:hover:brightness-110 [contain:layout]">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Email</label>
                <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 dark:border-slate-700/50 dark:bg-slate-800/35">
                  <Mail size={16} className="text-indigo-500 dark:text-indigo-400" />
                  <input id="login-email" type="email" name="email" value={form.email} onChange={handleChange} required
                    className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Password</label>
                <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 dark:border-slate-700/50 dark:bg-slate-800/35">
                  <LockKeyhole size={16} className="text-indigo-500 dark:text-indigo-400" />
                  <input id="login-password" type="password" name="password" value={form.password} onChange={handleChange} required
                    className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:from-indigo-400 hover:to-violet-400 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-glow dark:hover:shadow-glow-lg"
              >
                {loading ? 'Signing in...' : 'Login'}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            {error && <p className="mt-4 text-sm text-rose-500 dark:text-rose-300">{error}</p>}
            {success && <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-300">{success}</p>}

            <div className="mt-6 border-t border-slate-200/50 pt-6 dark:border-slate-700/50">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Forgot password?</p>
              <form onSubmit={handleReset} className="mt-3 space-y-3">
                <input type="email" value={resetEmail} onChange={e => setResetEmail(e.target.value)} placeholder="Enter email to reset password" required
                  className="w-full rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500/50"
                />
                <button type="submit" disabled={loading}
                  className="rounded-xl border border-slate-200/60 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"
                >
                  Send reset email
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminLogin
