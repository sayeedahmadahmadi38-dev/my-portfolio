import { Moon, Sun } from 'lucide-react'
import { useTheme } from './ThemeProvider'

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/60 bg-white/60 text-slate-600 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/60 dark:hover:text-slate-200"
    >
      <Sun size={16} className={`absolute transition-all duration-300 ${theme === 'dark' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`} />
      <Moon size={16} className={`absolute transition-all duration-300 ${theme === 'dark' ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`} />
    </button>
  )
}

export default ThemeToggle
