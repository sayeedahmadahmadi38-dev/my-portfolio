import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, CheckCircle, Copy, ExternalLink, Globe, Mail, MapPin, Menu, PhoneCall, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import SkillGroup from '../components/SkillGroup'
import ProjectCard from '../components/ProjectCard'
import SkeletonLoader from '../components/SkeletonLoader'
import ThemeToggle from '../components/ThemeToggle'
import profileImage from '../../assests/mylogo.png'
import { loadPortfolioData, submitContactMessage } from '../services/portfolioService'

const initialForm = { name: '', email: '', message: '' }

const socialIconMap = {
  linkedin: Briefcase,
  github: ExternalLink,
  website: Globe,
  default: Globe
}

const navItems = ['About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact']

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
}

const useTypewriter = (text, { typingSpeed = 80, deletingSpeed = 50, pauseAfterType = 2000, pauseAfterDelete = 500 } = {}) => {
  const [displayed, setDisplayed] = useState('')
  const idxRef = useRef(0)
  const dirRef = useRef(1)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!text) { setDisplayed(''); return }
    idxRef.current = 0; dirRef.current = 1; setDisplayed('')

    const tick = () => {
      if (dirRef.current === 1) {
        if (idxRef.current < text.length) {
          setDisplayed(text.slice(0, idxRef.current + 1))
          idxRef.current++
          timerRef.current = setTimeout(tick, typingSpeed)
        } else {
          dirRef.current = -1
          timerRef.current = setTimeout(tick, pauseAfterType)
        }
      } else {
        if (idxRef.current > 0) {
          idxRef.current--
          setDisplayed(text.slice(0, idxRef.current))
          timerRef.current = setTimeout(tick, deletingSpeed)
        } else {
          dirRef.current = 1
          timerRef.current = setTimeout(tick, pauseAfterDelete)
        }
      }
    }

    timerRef.current = setTimeout(tick, 0)
    return () => clearTimeout(timerRef.current)
  }, [text, typingSpeed, deletingSpeed, pauseAfterType, pauseAfterDelete])

  return displayed
}

const Home = () => {
  const [portfolioData, setPortfolioData] = useState({
    profile: null, skills: [], experience: [], education: [], projects: []
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formState, setFormState] = useState(initialForm)
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isOffline, setIsOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const fetchPortfolio = async () => {
    try { setLoading(true); setError(''); const data = await loadPortfolioData(); setPortfolioData(data) }
    catch (fetchError) { setError(fetchError.message) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    const handleOnline = () => { setIsOffline(false); fetchPortfolio() }
    const handleOffline = () => setIsOffline(true)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    fetchPortfolio()
    return () => { window.removeEventListener('online', handleOnline); window.removeEventListener('offline', handleOffline) }
  }, [])

  const profile = portfolioData.profile ?? {}

  const groupedSkills = useMemo(() => {
    return portfolioData.skills.reduce((groups, skill) => {
      const category = skill.category || 'General'
      if (!groups[category]) groups[category] = []
      groups[category].push({ name: skill.name, icon: skill.icon || '' })
      return groups
    }, {})
  }, [portfolioData.skills])

  const socialLinks = useMemo(() => {
    const ensureUrl = url => url && !/^https?:\/\//i.test(url) ? `https://${url}` : url
    if (Array.isArray(profile.socialLinks) && profile.socialLinks.length > 0) {
      return profile.socialLinks.filter(item => item?.url).map(item => ({
        label: item.label || item.icon || 'Link', url: ensureUrl(item.url),
        icon: socialIconMap[item.icon] || socialIconMap.default,
        action: item.icon === 'website' ? 'copy' : 'open'
      }))
    }
    const links = []
    if (profile.linkedin) links.push({ label: 'LinkedIn', url: ensureUrl(profile.linkedin), icon: socialIconMap.linkedin, action: 'open' })
    if (profile.github) links.push({ label: 'GitHub', url: ensureUrl(profile.github), icon: socialIconMap.github, action: 'open' })
    if (links.length === 0) links.push({ label: 'Portfolio', url: '#contact', icon: socialIconMap.default, action: 'open' })
    return links
  }, [profile])

  const handleChange = e => { const { name, value } = e.target; setFormState(prev => ({ ...prev, [name]: value })) }

  const handleSubmit = async e => {
    e.preventDefault(); setIsSubmitting(true); setFormStatus({ type: 'idle', message: '' })
    try { await submitContactMessage(formState); setFormStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been saved.' }); setFormState(initialForm) }
    catch (submitError) { setFormStatus({ type: 'error', message: submitError.message || 'Unable to save your message right now.' }) }
    finally { setIsSubmitting(false) }
  }

  const brandInitial = profile.name ? profile.name.charAt(0) : 'P'
  const profileAvatar = profile.profileImage || profileImage
  const footerText = profile.footerText || `© ${new Date().getFullYear()} ${profile.name || ''}`

  const typedTitle = useTypewriter(profile.title || '')

  return (
    <div className="text-slate-900 dark:text-slate-100">
      <style>{`@keyframes blink { 0%,100% { opacity: 1 } 50% { opacity: 0 } }`}</style>
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-3 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="sticky top-3 z-30 rounded-2xl border border-slate-200/60 bg-white/70 px-4 py-2.5 shadow-lg backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-base font-bold text-white shadow-sm dark:shadow-glow">
                {brandInitial}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{profile.name || ''}</p>
                <p className="text-xs text-slate-500 dark:text-slate-200">
                  {typedTitle}<span className="ml-0.5 inline-block h-3 w-[2px] bg-indigo-400 align-text-bottom" style={{ animation: 'blink 1s step-end infinite' }} />
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <nav className="hidden items-center gap-1 md:flex">
                {navItems.map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/60 dark:hover:text-white"
                  >
                    {item}
                  </a>
                ))}
              </nav>
              <ThemeToggle />
              <button
                type="button" aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/60 bg-white/60 text-slate-600 shadow-sm backdrop-blur-sm transition-all hover:bg-white md:hidden dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-300 dark:hover:bg-slate-800/60"
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 overflow-hidden rounded-xl border border-slate-200/60 bg-white/95 p-2 dark:border-slate-700/50 dark:bg-slate-800/50"
            >
              <div className="flex flex-col gap-1">
                {navItems.map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/60"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </motion.header>

        <main className="pt-8">
          {loading ? (
            <SkeletonLoader />
          ) : (
            <motion.div variants={staggerContainer} initial="hidden" animate="visible">
              <motion.section variants={staggerItem} id="home" className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-7 shadow-lg transition-all duration-300 ease-out hover:scale-[1.02] backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110 [contain:layout] sm:p-8">
                  <div className="absolute inset-0 -z-0 bg-gradient-to-br from-indigo-500/[0.03] to-violet-500/[0.03] dark:from-indigo-400/[0.04] dark:to-violet-400/[0.04]" />
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/40 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/15 dark:text-indigo-300">
                    <CheckCircle size={12} />
                    {profile.heroBadge || ''}
                  </span>
                  <h1 className="mt-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 bg-clip-text text-4xl font-bold tracking-tight text-transparent dark:from-white dark:via-slate-200 dark:to-slate-400 sm:text-5xl lg:text-6xl">
{profile.name || ''}
                  </h1>
                  <p className="mt-3 text-lg text-slate-600 dark:text-slate-200">
                    {typedTitle}<span className="ml-0.5 inline-block h-5 w-[3px] bg-indigo-500 align-text-bottom" style={{ animation: 'blink 1s step-end infinite' }} />
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-200">
                    {profile.intro || profile.bio || profile.description || ''}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href="#contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:from-indigo-400 hover:to-violet-400 hover:shadow-md dark:shadow-glow dark:hover:shadow-glow-lg"
                    >
                      Let's Connect
                      <ArrowRight size={16} />
                    </a>
                    <a href="#projects"
                      className="inline-flex items-center rounded-xl border border-slate-200/60 bg-white/60 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"
                    >
                      View Projects
                    </a>
                  </div>

                  {socialLinks.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {socialLinks.map((link, idx) => {
                        const Icon = link.icon
                        const isCopy = link.action === 'copy'
                        const label = link.label
                        return (
                          <a
                            key={`${link.url}-${idx}`}
                            href={isCopy ? '#' : link.url}
                            target={isCopy ? undefined : '_blank'}
                            rel={isCopy ? undefined : 'noopener noreferrer'}
                            onClick={isCopy ? (e => { e.preventDefault(); navigator.clipboard.writeText(link.url); alert('Link copied!') }) : undefined}
                            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-slate-200/50 bg-white/60 px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all duration-300 ease-out hover:scale-[1.04] hover:border-indigo-200/60 hover:bg-white hover:text-indigo-600 hover:shadow-md focus-visible:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500/30 dark:border-slate-700/50 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-indigo-500/30 dark:hover:bg-slate-800/70 dark:hover:text-indigo-300 dark:hover:shadow-glow dark:focus-visible:border-indigo-400/60"
                            aria-label={isCopy ? `Copy ${label} link` : `Open ${label}`}
                          >
                            <span className="relative z-10 flex items-center gap-2">
                              <Icon size={16} className="shrink-0 text-slate-400 transition-colors duration-300 group-hover:text-indigo-500 dark:text-slate-400 dark:group-hover:text-indigo-300" />
                              <span>{label}</span>
                              {isCopy && (
                                <Copy size={13} className="shrink-0 text-slate-400 transition-all duration-300 group-hover:text-indigo-400 dark:text-slate-500 dark:group-hover:text-indigo-300" />
                              )}
                            </span>
                            <span className="absolute inset-0 -translate-x-full rounded-xl bg-gradient-to-r from-indigo-500/[0.04] to-violet-500/[0.04] transition-transform duration-500 ease-out group-hover:translate-x-0 dark:from-indigo-400/[0.06] dark:to-violet-400/[0.06]" />
                          </a>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 shadow-lg transition-all duration-300 ease-out hover:scale-[1.02] backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110 [contain:layout]">
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800/35">
                      <img src={profileAvatar} alt={profile.name || ''} loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        onError={e => { e.currentTarget.style.display = 'none' }}
                      />
                    </div>
                    <div className="p-5">
                      <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{profile.name || ''}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-200">
                        {profile.title || ''}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200/50 bg-white/40 [contain:layout] px-4 py-3.5 backdrop-blur-sm transition-all duration-200 dark:border-slate-700/50 dark:bg-slate-800/35 dark:hover:border-slate-600 dark:hover:brightness-110">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-200">Experience</p>
                      <p className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {portfolioData.experience.length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200/50 bg-white/40 [contain:layout] px-4 py-3.5 backdrop-blur-sm transition-all duration-200 dark:border-slate-700/50 dark:bg-slate-800/35 dark:hover:border-slate-600 dark:hover:brightness-110">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-200">Projects</p>
                      <p className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {portfolioData.projects.length}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>

              {error && (
                <motion.div variants={staggerItem}
                  className="mt-6 rounded-xl border border-rose-200/60 bg-rose-50/60 px-4 py-3 text-sm text-rose-700 backdrop-blur-sm dark:border-rose-900/30 dark:bg-rose-950/30 dark:text-rose-300"
                >
                  <span className="font-semibold">{error}</span>
                  <button type="button" onClick={fetchPortfolio}
                    className="ml-3 rounded-lg border border-rose-300/60 px-3 py-1 text-xs font-semibold transition-colors hover:bg-rose-100/60 dark:border-rose-700/30 dark:hover:bg-rose-900/30"
                  >
                    Retry
                  </button>
                </motion.div>
              )}

              <motion.section variants={staggerItem} id="about" className="mt-16">
                <SectionHeader eyebrow="About me" title={profile.aboutTitle || ''} description={profile.about || profile.bio || ''} />
              </motion.section>

              <motion.section variants={staggerItem} id="skills" className="mt-2">
                <SectionHeader eyebrow="Skills" title={profile.skillsTitle || ''} />
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {Object.entries(groupedSkills).map(([category, items]) => (
                    <SkillGroup key={category} title={category} items={items} />
                  ))}
                </div>
              </motion.section>

              <motion.section variants={staggerItem} id="experience" className="mt-16">
                <SectionHeader eyebrow="Experience" title={profile.experienceTitle || ''} />
                <div className="grid gap-4 md:grid-cols-2">
                  {portfolioData.experience.map(item => (
                    <article key={item.id}
                      className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-indigo-500/20 dark:hover:brightness-110 dark:hover:shadow-glow [contain:layout]"
                    >
                      <div className="absolute inset-0 -z-0 bg-gradient-to-br from-indigo-500/[0.02] to-violet-500/[0.02] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-indigo-400/[0.04] dark:to-violet-400/[0.04]" />
                      <span className="relative z-[1] text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:text-indigo-300">{item.period}</span>
                      <h3 className="relative z-[1] mt-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{item.role}</h3>
                      <p className="relative z-[1] mt-1 text-sm font-medium text-slate-600 dark:text-slate-200">{item.company}</p>
                      <p className="relative z-[1] mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-200">{item.summary}</p>
                    </article>
                  ))}
                </div>
              </motion.section>

              <motion.section variants={staggerItem} id="education" className="mt-16">
                <SectionHeader eyebrow="Education" title={profile.educationTitle || ''} />
                <div className="grid gap-4 md:grid-cols-2">
                  {portfolioData.education.map(item => (
                    <article key={item.id}
                      className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-6 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-indigo-500/20 dark:hover:brightness-110 dark:hover:shadow-glow [contain:layout]"
                    >
                      <div className="absolute inset-0 -z-0 bg-gradient-to-br from-indigo-500/[0.02] to-violet-500/[0.02] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-indigo-400/[0.04] dark:to-violet-400/[0.04]" />
                      <span className="relative z-[1] text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:text-indigo-300">{item.period}</span>
                      <h3 className="relative z-[1] mt-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{item.degree}</h3>
                      <p className="relative z-[1] mt-1 text-sm text-slate-600 dark:text-slate-200">{item.school}</p>
                      {item.details && <p className="relative z-[1] mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-200">{item.details}</p>}
                    </article>
                  ))}
                </div>
              </motion.section>

              <motion.section variants={staggerItem} id="projects" className="mt-16">
                <SectionHeader eyebrow="Projects" title={profile.projectsTitle || ''} description={profile.projectsDescription || ''} />
                <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                  {portfolioData.projects.map(project => (
                    <ProjectCard key={project.id} title={project.title} description={project.description} image={project.image} link={project.link} tags={project.tags || []} />
                  ))}
                </div>
              </motion.section>

              <motion.section variants={staggerItem} id="contact" className="mt-16">
                <SectionHeader eyebrow="Contact" title={profile.contactTitle || ''} description={profile.contactSubtitle || ''} />
                <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-6 shadow-lg transition-all duration-300 ease-out hover:scale-[1.02] backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110 [contain:layout]">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-200">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-500/10">
                          <Mail size={16} className="text-indigo-600 dark:text-indigo-300" />
                        </div>
                        {profile.email ? <a href={`mailto:${profile.email}`} className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">{profile.email}</a> : <span />}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-200">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-500/10">
                          <PhoneCall size={16} className="text-indigo-600 dark:text-indigo-300" />
                        </div>
                        {profile.phone ? <a href={`https://wa.me/${profile.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">{profile.phone}</a> : <span />}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-200">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-500/10">
                          <MapPin size={16} className="text-indigo-600 dark:text-indigo-300" />
                        </div>
                        <span>{profile.location || ''}</span>
                      </div>
                    </div>

                  </div>

                  <form onSubmit={handleSubmit} className="overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-6 shadow-lg transition-all duration-300 ease-out hover:scale-[1.02] backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110 [contain:layout]">
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Name</label>
                        <input id="name" type="text" name="name" value={formState.name} onChange={handleChange} required
                          className="mt-1.5 w-full rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500/50"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Email</label>
                        <input id="email" type="email" name="email" value={formState.email} onChange={handleChange} required
                          className="mt-1.5 w-full rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500/50"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-200">Message</label>
                        <textarea id="message" name="message" value={formState.message} onChange={handleChange} rows={5} required
                          className="mt-1.5 w-full rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500/50"
                          placeholder="Your message..."
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button type="submit" disabled={isSubmitting || isOffline}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:from-indigo-400 hover:to-violet-400 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-glow dark:hover:shadow-glow-lg"
                      >
                        {isSubmitting ? 'Saving...' : isOffline ? 'Offline' : 'Send Message'}
                        {!isOffline && <ArrowRight size={16} />}
                      </button>
                      {isOffline && <span className="text-sm text-rose-400">Reconnect to the internet to send a message.</span>}
                    </div>

                    {formStatus.message && (
                      <p className={`mt-3 text-sm ${formStatus.type === 'error' ? 'text-rose-500 dark:text-rose-300' : 'text-emerald-600 dark:text-emerald-300'}`}>
                        {formStatus.message}
                      </p>
                    )}
                  </form>
                </div>
              </motion.section>
            </motion.div>
          )}
        </main>

        <footer className="mt-16 border-t border-slate-200/50 pt-8 text-center text-sm text-slate-500 dark:border-slate-700/50 dark:text-slate-200">
          <p>{footerText}</p>
        </footer>
      </div>
    </div>
  )
}

export default Home
