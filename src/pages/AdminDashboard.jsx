import { motion } from 'framer-motion'
import { Atom, Binary, Bot, Box, Brain, BrainCircuit, Cloud, Code2, Coffee, Container, Cpu, Database, FileCode, FileJson, Flame, Focus, Gamepad, Gem, GitFork, Globe, Image, KeyRound, Layout, LogOut, Network, Package, Paintbrush, Palette, PenSquare, PenTool, PlusCircle, Server, ShieldCheck, Ship, Smartphone, Sparkles, Terminal, TestTube, Trash2, Workflow, Zap } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { changeAdminPassword, createCollectionItem, deleteCollectionItem, getAdminData, saveProfile, signOutAdmin, updateCollectionItem } from '../services/adminService'

const defaultProfile = {
  name: '', title: '', intro: '', bio: '', about: '', email: '', phone: '', location: '',
  profileImage: '', socialLinks: [], linkedin: '', github: '', heroBadge: '',
  aboutTitle: '', skillsTitle: '', experienceTitle: '', educationTitle: '',
  projectsTitle: '', projectsDescription: '', contactTitle: '', contactSubtitle: '', footerText: ''
}

const emptyItem = {
  skills: { name: '', category: '', icon: '', order: 1 },
  experience: { role: '', company: '', period: '', summary: '', order: 1 },
  education: { degree: '', school: '', period: '', details: '', order: 1 },
  projects: { title: '', description: '', link: '', image: '', tags: '', order: 1 }
}

const inputCls = "mt-1.5 w-full rounded-xl border border-slate-200/60 bg-white/80 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-500/50"

const InputField = ({ name, label, type = 'text', value, onChange, required, placeholder, rows }) => (
  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
    {label}
    {rows ? (
      <textarea name={name} value={value || ''} onChange={onChange} rows={rows} required={required} placeholder={placeholder} className={inputCls} />
    ) : (
      <input type={type} name={name} value={value || ''} onChange={onChange} required={required} placeholder={placeholder} className={inputCls} />
    )}
  </label>
)

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [profile, setProfile] = useState(defaultProfile)
  const [skills, setSkills] = useState([])
  const [experience, setExperience] = useState([])
  const [education, setEducation] = useState([])
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [activeTab, setActiveTab] = useState('profile')
  const [editor, setEditor] = useState({ collection: 'skills', item: emptyItem.skills, editingId: null })
  const [passwordForm, setPasswordForm] = useState({ newPassword: '', confirmPassword: '' })
  const [skillCategoryFilter, setSkillCategoryFilter] = useState('all')

  const refreshData = async () => {
    try {
      const data = await getAdminData()
      setProfile(prev => ({ ...prev, ...data.profile, socialLinks: Array.isArray(data.profile?.socialLinks) ? data.profile.socialLinks : [] }))
      setSkills(data.skills || []); setExperience(data.experience || []); setEducation(data.education || []); setProjects(data.projects || []); setMessages(data.messages || [])
    } catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to refresh admin data.' }) }
  }

  const loadAdminData = async () => {
    setLoading(true)
    try {
      const data = await getAdminData()
      setProfile({ ...defaultProfile, ...data.profile, socialLinks: Array.isArray(data.profile?.socialLinks) ? data.profile.socialLinks : [] })
      setSkills(data.skills || []); setExperience(data.experience || []); setEducation(data.education || []); setProjects(data.projects || []); setMessages(data.messages || [])
    } catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to load admin data.' }) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadAdminData() }, [])

  const collectionLabels = useMemo(() => ({
    profile: 'Profile', skills: 'Skills', experience: 'Experience', education: 'Education', projects: 'Projects', messages: 'Messages'
  }), [])

  const crudTabs = ['skills', 'experience', 'education', 'projects']

  const getEditorDefaults = collection => collection === 'projects' ? { ...emptyItem.projects } : { ...emptyItem[collection] }

  const switchTab = tab => {
    setActiveTab(tab)
    if (crudTabs.includes(tab)) { setEditor({ collection: tab, editingId: null, item: getEditorDefaults(tab) }); return }
    setEditor({ collection: 'skills', editingId: null, item: getEditorDefaults('skills') })
  }

  const formatMessageDate = value => {
    if (!value) return 'Unknown date'
    if (typeof value?.toDate === 'function') { try { return value.toDate().toLocaleString() } catch { return 'Unknown date' } }
    if (value instanceof Date) return value.toLocaleString()
    if (typeof value === 'string') { const d = new Date(value); return !Number.isNaN(d.getTime()) ? d.toLocaleString() : value }
    return String(value)
  }

  const startCreate = collection => { setActiveTab(collection); setEditor({ collection, editingId: null, item: getEditorDefaults(collection) }) }

  const startEdit = (collection, item) => {
    setActiveTab(collection)
    setEditor({ collection, editingId: item.id, item: collection === 'projects' ? { ...item, tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || '') } : { ...item } })
  }

  const skillIconMap = {
    html: 'Code2', html5: 'Code2', css: 'FileJson', css3: 'FileJson',
    javascript: 'FileJson', js: 'FileJson', typescript: 'FileJson', ts: 'FileJson',
    react: 'Atom', reactjs: 'Atom', next: 'Globe', nextjs: 'Globe', vue: 'Globe', vuejs: 'Globe', angular: 'Globe',
    node: 'Server', nodejs: 'Server', express: 'Server', django: 'Server', laravel: 'Server', flask: 'Server',
    python: 'Terminal', java: 'Coffee', c: 'FileCode', cpp: 'FileCode', csharp: 'FileCode', php: 'FileCode',
    ruby: 'Gem', go: 'Binary', golang: 'Binary', rust: 'Binary', swift: 'Binary', kotlin: 'Binary',
    sql: 'Database', mysql: 'Database', postgresql: 'Database', mongodb: 'Database', mongo: 'Database', redis: 'Database', firestore: 'Database',
    firebase: 'Flame',
    docker: 'Container', kubernetes: 'Ship', k8s: 'Ship',
    aws: 'Cloud', gcp: 'Cloud', azure: 'Cloud',
    git: 'GitFork', github: 'GitFork',
    figma: 'PenTool', photoshop: 'Image', illustrator: 'Image', xd: 'PenTool',
    tailwind: 'Paintbrush', tailwindcss: 'Paintbrush', bootstrap: 'Layout', sass: 'Paintbrush', scss: 'Paintbrush',
    linux: 'Terminal', bash: 'Terminal', shell: 'Terminal',
    wordpress: 'Globe', shopify: 'Globe',
    rest: 'Globe', graphql: 'Globe', api: 'Globe',
    unity: 'Gamepad', reactnative: 'Smartphone', flutter: 'Smartphone',
    jest: 'TestTube', mocha: 'TestTube', cypress: 'TestTube', testing: 'TestTube',
    webpack: 'Package', rollup: 'Package', vite: 'Package', babel: 'Package',
    redux: 'Box', mobx: 'Box', zustand: 'Box',
    framer: 'Focus', framermotion: 'Focus', gsap: 'Focus',
    three: 'Focus', threejs: 'Focus', webgl: 'Focus',
  }

  const getSkillIcon = name => {
    const key = name.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
    return skillIconMap[key] || skillIconMap[name.trim().toLowerCase()] || ''
  }

  const handleSkillNameChange = e => {
    const { value } = e.target
    setEditor(prev => ({ ...prev, item: { ...prev.item, name: value, icon: prev.item.icon || getSkillIcon(value) } }))
  }

  const handleProfileChange = e => { const { name, value } = e.target; setProfile(prev => ({ ...prev, [name]: value })) }
  const handleEditorChange = e => { const { name, value } = e.target; setEditor(prev => ({ ...prev, item: { ...prev.item, [name]: value } })) }

  const handleProfileSave = async e => {
    e.preventDefault(); setSaving(true); setStatus({ type: 'idle', message: '' })
    try { await saveProfile(profile); setStatus({ type: 'success', message: 'Profile updated successfully.' }) }
    catch (error) { setStatus({ type: 'error', message: error.message || 'Failed to save profile.' }) }
    finally { setSaving(false) }
  }

  const handleCollectionSubmit = async e => {
    e.preventDefault(); setSaving(true); setStatus({ type: 'idle', message: '' })
    try {
      const payload = { ...editor.item }
      if (editor.collection === 'projects' && typeof payload.tags === 'string') payload.tags = payload.tags.split(',').map(t => t.trim()).filter(Boolean)
      if (editor.editingId) { await updateCollectionItem(editor.collection, editor.editingId, payload); setStatus({ type: 'success', message: `${editor.collection.slice(0, -1)} updated.` }) }
      else { await createCollectionItem(editor.collection, payload); setStatus({ type: 'success', message: `${editor.collection.slice(0, -1)} added.` }) }
      await refreshData(); startCreate(editor.collection)
    } catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to save this item.' }) }
    finally { setSaving(false) }
  }

  const handleDelete = async (collection, itemId) => {
    if (!window.confirm('Delete this item?')) return
    try { await deleteCollectionItem(collection, itemId); await refreshData(); setStatus({ type: 'success', message: 'Item deleted.' }) }
    catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to delete item.' }) }
  }

  const handleDeleteMessage = async messageId => {
    if (!window.confirm('Delete this message?')) return
    try { await deleteCollectionItem('messages', messageId); await refreshData(); setStatus({ type: 'success', message: 'Message deleted.' }) }
    catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to delete message.' }) }
  }

  const handleRefreshMessages = async () => { setStatus({ type: 'idle', message: '' }); try { await refreshData(); setStatus({ type: 'success', message: 'Messages refreshed.' }) } catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to refresh messages.' }) } }

  const allIcons = [
    { name: 'Code2', icon: Code2 }, { name: 'FileJson', icon: FileJson }, { name: 'Atom', icon: Atom },
    { name: 'Server', icon: Server }, { name: 'Database', icon: Database }, { name: 'Container', icon: Container },
    { name: 'Cloud', icon: Cloud }, { name: 'Flame', icon: Flame }, { name: 'Terminal', icon: Terminal },
    { name: 'Paintbrush', icon: Paintbrush }, { name: 'PenTool', icon: PenTool },
    { name: 'Coffee', icon: Coffee }, { name: 'Gem', icon: Gem }, { name: 'Binary', icon: Binary },
    { name: 'GitFork', icon: GitFork }, { name: 'Globe', icon: Globe }, { name: 'Smartphone', icon: Smartphone },
    { name: 'Layout', icon: Layout }, { name: 'Palette', icon: Palette }, { name: 'Box', icon: Box },
    { name: 'Package', icon: Package }, { name: 'Focus', icon: Focus },
    { name: 'Ship', icon: Ship }, { name: 'FileCode', icon: FileCode }, { name: 'Image', icon: Image },
    { name: 'Gamepad', icon: Gamepad }, { name: 'TestTube', icon: TestTube },
    { name: 'Brain', icon: Brain }, { name: 'BrainCircuit', icon: BrainCircuit }, { name: 'Bot', icon: Bot },
    { name: 'Sparkles', icon: Sparkles }, { name: 'Cpu', icon: Cpu }, { name: 'Network', icon: Network },
    { name: 'Workflow', icon: Workflow }, { name: 'Zap', icon: Zap },
  ]

  const iconCategories = {
    frontend:   ['Code2', 'Atom', 'FileCode', 'Layout', 'Palette', 'Paintbrush', 'PenTool', 'Image', 'Globe', 'Smartphone', 'Box', 'Package', 'Focus', 'Zap', 'Brain', 'BrainCircuit', 'Bot', 'Sparkles', 'Cpu', 'Workflow'],
    backend:    ['Server', 'Database', 'Container', 'Cloud', 'Terminal', 'Binary', 'Code2', 'FileJson', 'Flame', 'Network', 'Cpu', 'Ship', 'Workflow', 'Zap'],
    ai:         ['Brain', 'BrainCircuit', 'Bot', 'Sparkles', 'Cpu', 'Network', 'Workflow', 'Zap', 'Binary', 'Atom', 'Database', 'Terminal'],
    devops:     ['Cloud', 'Container', 'Server', 'Terminal', 'Ship', 'Network', 'Flame', 'GitFork', 'Zap', 'Cpu', 'Database'],
    mobile:     ['Smartphone', 'Globe', 'Cloud', 'Server', 'Database', 'Zap', 'Flame', 'Terminal'],
    design:     ['Paintbrush', 'PenTool', 'Palette', 'Layout', 'Image', 'Box', 'Package', 'Focus', 'Atom', 'PenTool', 'Gem', 'Sparkles'],
    tools:      ['GitFork', 'Terminal', 'Coffee', 'Package', 'Box', 'Focus', 'Gem', 'TestTube', 'Gamepad', 'Zap'],
    database:   ['Database', 'Server', 'Container', 'Cloud', 'Binary', 'Network', 'Cpu', 'Terminal', 'Flame'],
    cloud:      ['Cloud', 'Server', 'Container', 'Database', 'Network', 'Globe', 'Ship', 'Terminal', 'Zap'],
    creative:   ['Paintbrush', 'PenTool', 'Palette', 'Image', 'Layout', 'Atom', 'Gem', 'Sparkles', 'Focus', 'Box', 'Coffee'],
  }

  const getFilteredIcons = category => {
    if (!category) return allIcons
    const cat = category.toLowerCase().trim()
    const allowed = iconCategories[cat]
    if (!allowed) return allIcons
    return allIcons.filter(({ name }) => allowed.includes(name))
  }

  const IconPicker = ({ value, onChange, category }) => {
    const icons = getFilteredIcons(category)
    return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Icon</label>
      <div className="mt-1.5 grid grid-cols-8 gap-1.5 sm:grid-cols-10">
        {icons.map(({ name, icon: IconComponent }) => (
          <button key={name} type="button" onClick={() => onChange({ target: { name: 'icon', value: name } })}
            className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs transition-all ${
              value === name
                ? 'border-indigo-500 bg-indigo-50 text-indigo-600 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-300'
                : 'border-slate-200/60 bg-white/60 text-slate-500 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:bg-slate-800/60'
            }`}
            title={name}
          >
            <IconComponent size={16} />
          </button>
        ))}
      </div>
      {value && <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">Selected: {value}</p>}
    </div>
    )
  }

  const handlePasswordChange = async e => {
    e.preventDefault(); setSaving(true); setStatus({ type: 'idle', message: '' })
    if (passwordForm.newPassword !== passwordForm.confirmPassword) { setStatus({ type: 'error', message: 'Passwords do not match.' }); setSaving(false); return }
    try { await changeAdminPassword(passwordForm.newPassword); setStatus({ type: 'success', message: 'Password updated successfully.' }); setPasswordForm({ newPassword: '', confirmPassword: '' }) }
    catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to change password.' }) }
    finally { setSaving(false) }
  }

  const handleLogout = async () => { try { await signOutAdmin(); navigate('/admin/login', { replace: true }) } catch (error) { setStatus({ type: 'error', message: error.message || 'Unable to sign out.' }) } }

  const renderInputs = () => {
    if (editor.collection === 'skills') return (<><InputField name="name" label="Skill Name" value={editor.item.name} onChange={handleSkillNameChange} required /><InputField name="category" label="Category" value={editor.item.category} onChange={handleEditorChange} required /><IconPicker value={editor.item.icon} onChange={handleEditorChange} category={editor.item.category} /><InputField name="order" label="Order" type="number" value={editor.item.order} onChange={handleEditorChange} required /></>)
    if (editor.collection === 'experience') return (<><InputField name="role" label="Role" value={editor.item.role} onChange={handleEditorChange} required /><InputField name="company" label="Company" value={editor.item.company} onChange={handleEditorChange} required /><InputField name="period" label="Period" value={editor.item.period} onChange={handleEditorChange} required /><InputField name="summary" label="Summary" value={editor.item.summary} onChange={handleEditorChange} rows={4} required /><InputField name="order" label="Order" type="number" value={editor.item.order} onChange={handleEditorChange} required /></>)
    if (editor.collection === 'education') return (<><InputField name="degree" label="Degree" value={editor.item.degree} onChange={handleEditorChange} required /><InputField name="school" label="School" value={editor.item.school} onChange={handleEditorChange} required /><InputField name="period" label="Period" value={editor.item.period} onChange={handleEditorChange} required /><InputField name="details" label="Details" value={editor.item.details} onChange={handleEditorChange} rows={3} /><InputField name="order" label="Order" type="number" value={editor.item.order} onChange={handleEditorChange} required /></>)
    return (<><InputField name="title" label="Title" value={editor.item.title} onChange={handleEditorChange} required /><InputField name="description" label="Description" value={editor.item.description} onChange={handleEditorChange} rows={4} required /><InputField name="link" label="Link" value={editor.item.link} onChange={handleEditorChange} placeholder="https://..." /><InputField name="image" label="Image URL" value={editor.item.image} onChange={handleEditorChange} /><InputField name="tags" label="Tags (comma separated)" value={editor.item.tags} onChange={handleEditorChange} /><InputField name="order" label="Order" type="number" value={editor.item.order} onChange={handleEditorChange} required /></>)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white/60 px-5 py-3 shadow-sm backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200">
          <div className="h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
          <span className="text-sm">Loading admin dashboard...</span>
        </div>
    </div>
    )
  }

  const cardCls = "rounded-2xl border border-slate-200/60 bg-white/50 [contain:layout] p-6 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110"
  const gradientBtnCls = "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:from-indigo-400 hover:to-violet-400 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-glow dark:hover:shadow-glow-lg"
  const ghostBtnCls = "rounded-xl border border-slate-200/60 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"

  return (
    <div className="min-h-screen px-4 pb-12 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/60 bg-white/70 px-5 py-4 shadow-lg backdrop-blur-xl dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:hover:brightness-105"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/40 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/15 dark:text-indigo-300">
              <ShieldCheck size={12} />
              Admin Panel
            </span>
            <h1 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">Portfolio Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button type="button" onClick={handleLogout} className={ghostBtnCls}>
              <LogOut size={15} /> Logout
            </button>
          </div>
        </motion.div>

        {status.message && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className={`mt-4 rounded-xl px-4 py-3 text-sm ${
              status.type === 'error'
                ? 'border border-rose-200/60 bg-rose-50/60 text-rose-700 dark:border-rose-900/30 dark:bg-rose-950/30 dark:text-rose-300'
                : 'border border-emerald-200/60 bg-emerald-50/60 text-emerald-700 dark:border-emerald-900/30 dark:bg-slate-800/35 dark:text-emerald-300'
            }`}
          >
            {status.message}
          </motion.div>
        )}

        <div className="mt-4 grid gap-4 xl:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-slate-200/60 bg-white/50 [contain:layout] p-5 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/40 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/15 dark:text-indigo-300">
              <ShieldCheck size={12} /> Manage content
            </span>
            <nav className="mt-4 space-y-1.5">
              {Object.entries(collectionLabels).map(([key, label]) => (
                <button key={key} type="button" onClick={() => switchTab(key)}
                  className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                    activeTab === key
                      ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm dark:shadow-glow'
                      : 'border border-slate-200/50 bg-white/60 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
            <div className="mt-5 space-y-1.5 border-t border-slate-200/50 pt-4 text-xs text-slate-500 dark:border-slate-700/50 dark:text-slate-200">
              <p><span className="font-semibold text-slate-700 dark:text-white">{skills.length}</span> skills</p>
              <p><span className="font-semibold text-slate-700 dark:text-white">{experience.length}</span> experiences</p>
              <p><span className="font-semibold text-slate-700 dark:text-white">{education.length}</span> education entries</p>
              <p><span className="font-semibold text-slate-700 dark:text-white">{projects.length}</span> projects</p>
              <p><span className="font-semibold text-slate-700 dark:text-white">{messages.length}</span> messages</p>
            </div>
          </aside>

          <section className="space-y-4">
            {activeTab === 'profile' && (
              <div className={cardCls}>
                <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Profile Settings</h2>
                <form onSubmit={handleProfileSave} className="mt-5 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <InputField name="name" label="Name" value={profile.name} onChange={handleProfileChange} required />
                    <InputField name="title" label="Title" value={profile.title} onChange={handleProfileChange} required />
                    <InputField name="intro" label="Intro / Short Bio" value={profile.intro} onChange={handleProfileChange} rows={3} />
                    <InputField name="about" label="About / Long Description" value={profile.about} onChange={handleProfileChange} rows={4} />
                    <InputField name="email" label="Email" value={profile.email} onChange={handleProfileChange} />
                    <InputField name="phone" label="Phone" value={profile.phone} onChange={handleProfileChange} />
                    <InputField name="location" label="Location" value={profile.location} onChange={handleProfileChange} />
                    <InputField name="profileImage" label="Profile Image URL" value={profile.profileImage} onChange={handleProfileChange} placeholder="/src/assets/profile.png" />
                    <InputField name="heroBadge" label="Hero Badge" value={profile.heroBadge} onChange={handleProfileChange} />
                    <InputField name="footerText" label="Footer Text" value={profile.footerText} onChange={handleProfileChange} />
                    <InputField name="aboutTitle" label="About Section Title" value={profile.aboutTitle} onChange={handleProfileChange} />
                    <InputField name="skillsTitle" label="Skills Section Title" value={profile.skillsTitle} onChange={handleProfileChange} />
                    <InputField name="experienceTitle" label="Experience Section Title" value={profile.experienceTitle} onChange={handleProfileChange} />
                    <InputField name="educationTitle" label="Education Section Title" value={profile.educationTitle} onChange={handleProfileChange} />
                    <InputField name="projectsTitle" label="Projects Section Title" value={profile.projectsTitle} onChange={handleProfileChange} />
                    <InputField name="projectsDescription" label="Projects Description" value={profile.projectsDescription} onChange={handleProfileChange} rows={2} />
                    <InputField name="contactTitle" label="Contact Section Title" value={profile.contactTitle} onChange={handleProfileChange} />
                    <InputField name="contactSubtitle" label="Contact Subtitle" value={profile.contactSubtitle} onChange={handleProfileChange} />
                  </div>

                  <div className="rounded-xl border border-slate-200/50 bg-slate-50/50 p-4 dark:border-slate-700/50 dark:bg-slate-800/35">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">Social Links</p>
                      </div>
                      <button type="button" onClick={() => setProfile(prev => ({ ...prev, socialLinks: [...(prev.socialLinks || []), { label: '', url: '', icon: 'website' }] }))}
                        className="rounded-lg border border-slate-200/60 bg-white/60 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"
                      >
                        Add Link
                      </button>
                    </div>
                    <div className="mt-4 space-y-3">
                      {(profile.socialLinks || []).map((link, index) => (
                        <div key={`link-${index}`} className="grid gap-3 rounded-xl border border-slate-200/50 bg-white/60 p-3 dark:border-slate-700/50 dark:bg-slate-800/35 md:grid-cols-[1fr_1fr_120px_auto]">
                          <input value={link.label || ''} onChange={e => setProfile(prev => ({ ...prev, socialLinks: (prev.socialLinks || []).map((l, i) => i === index ? { ...l, label: e.target.value } : l) }))} placeholder="Label" className="rounded-lg border border-slate-200/60 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition-all focus:border-indigo-300 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white" />
                          <input value={link.url || ''} onChange={e => setProfile(prev => ({ ...prev, socialLinks: (prev.socialLinks || []).map((l, i) => i === index ? { ...l, url: e.target.value } : l) }))} placeholder="https://example.com" className="rounded-lg border border-slate-200/60 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition-all focus:border-indigo-300 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white" />
                          <select value={link.icon || 'website'} onChange={e => setProfile(prev => ({ ...prev, socialLinks: (prev.socialLinks || []).map((l, i) => i === index ? { ...l, icon: e.target.value } : l) }))} className="rounded-lg border border-slate-200/60 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none transition-all focus:border-indigo-300 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-white">
                            <option value="linkedin">LinkedIn</option>
                            <option value="github">GitHub</option>
                            <option value="website">Website</option>
                          </select>
                          <button type="button" onClick={() => setProfile(prev => ({ ...prev, socialLinks: (prev.socialLinks || []).filter((_, i) => i !== index) }))}
                            className="rounded-lg border border-rose-200/60 bg-rose-50/60 px-3 py-2 text-xs font-semibold text-rose-600 transition-all hover:bg-rose-100/60 dark:border-rose-900/30 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-slate-800/60"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button type="submit" disabled={saving} className={gradientBtnCls}>
                      {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {crudTabs.includes(activeTab) && (
              <div className={cardCls}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{collectionLabels[activeTab]}</h2>
                  </div>
                  <button type="button" onClick={() => startCreate(activeTab)} className={gradientBtnCls}>
                    <PlusCircle size={15} /> New {collectionLabels[activeTab].slice(0, -1)}
                  </button>
                </div>

                <form onSubmit={handleCollectionSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">{renderInputs()}</div>
                  <div className="flex justify-end gap-3">
                    <button type="submit" disabled={saving} className={gradientBtnCls}>
                      {saving ? 'Saving...' : editor.editingId ? 'Update Item' : 'Create Item'}
                    </button>
                  </div>
                </form>

                <div className="mt-6 space-y-2">
                  {activeTab === 'skills' && (
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      <button type="button" onClick={() => setSkillCategoryFilter('all')}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                          skillCategoryFilter === 'all'
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-600 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-300'
                            : 'border-slate-200/60 bg-white/60 text-slate-500 hover:border-slate-300 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-400 dark:hover:border-slate-600'
                        }`}
                      >All</button>
                      {[...new Set(skills.map(s => s.category).filter(Boolean))].map(cat => (
                        <button key={cat} type="button" onClick={() => setSkillCategoryFilter(cat)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition-all ${
                            skillCategoryFilter === cat
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-600 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-300'
                              : 'border-slate-200/60 bg-white/60 text-slate-500 hover:border-slate-300 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-400 dark:hover:border-slate-600'
                          }`}
                        >{cat}</button>
                      ))}
                    </div>
                  )}
                  {(activeTab === 'skills' ? (skillCategoryFilter === 'all' ? skills : skills.filter(s => s.category === skillCategoryFilter)) : activeTab === 'experience' ? experience : activeTab === 'education' ? education : projects).map(item => (
                    <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/50 bg-white/40 [contain:layout] p-4 backdrop-blur-sm transition-all duration-200 hover:border-slate-200/80 hover:bg-white/60 dark:border-slate-700/50 dark:bg-slate-800/35 dark:hover:border-indigo-500/20 dark:hover:bg-slate-800/60 dark:hover:shadow-glow">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{item.name || item.role || item.degree || item.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-200 truncate">{item.category || item.company || item.school || item.description}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button type="button" onClick={() => startEdit(activeTab, item)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/60 bg-white/60 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-white dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"
                        ><PenSquare size={13} /> Edit</button>
                        <button type="button" onClick={() => handleDelete(activeTab, item.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200/60 bg-rose-50/60 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-all hover:bg-rose-100/60 dark:border-rose-900/30 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-slate-800/60"
                        ><Trash2 size={13} /> Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className={cardCls}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Messages</h2>
                  </div>
                  <button type="button" onClick={handleRefreshMessages} className={ghostBtnCls}>Refresh</button>
                </div>

                {messages.length === 0 ? (
                  <div className="mt-5 rounded-xl border border-dashed border-slate-200/50 bg-slate-50/40 px-5 py-10 text-center dark:border-slate-700/50 dark:bg-slate-800/20">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">No messages yet</p>
                  </div>
                ) : (
                  <div className="mt-5 overflow-hidden rounded-xl border border-slate-200/50 dark:border-slate-700/50">
                    <div className="hidden gap-4 border-b border-slate-200/50 bg-slate-50/50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200 md:grid md:grid-cols-[1.2fr_1.6fr_2.4fr_1.2fr_auto]">
                      <span>Name</span><span>Email</span><span>Message</span><span>Created</span><span>Actions</span>
                    </div>
                    <div className="divide-y divide-slate-200/50 dark:divide-slate-700/20">
                      {messages.map(message => (
                        <div key={message.id} className="gap-4 px-4 py-4 transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30 md:grid md:grid-cols-[1.2fr_1.6fr_2.4fr_1.2fr_auto] md:items-start">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">{message.name || 'Anonymous'}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-200">{message.email || 'No email'}</p>
                          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-200">{message.message || 'No content.'}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-200">{formatMessageDate(message.createdAt)}</p>
                          <button type="button" onClick={() => handleDeleteMessage(message.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200/60 bg-rose-50/60 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-all hover:bg-rose-100/60 dark:border-rose-900/30 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-slate-800/60"
                          ><Trash2 size={13} /> Delete</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className={cardCls}>
                <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Security</h2>
                <form onSubmit={handlePasswordChange} className="mt-5 grid gap-4 md:grid-cols-2">
                  <InputField name="newPassword" label="New Password" type="password" value={passwordForm.newPassword} onChange={e => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))} />
                  <InputField name="confirmPassword" label="Confirm Password" type="password" value={passwordForm.confirmPassword} onChange={e => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))} />
                  <div className="flex justify-end md:col-span-2">
                    <button type="submit" disabled={saving}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                    ><KeyRound size={15} /> {saving ? 'Updating...' : 'Update Password'}</button>
                  </div>
                </form>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
