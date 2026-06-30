import { Atom, Binary, Bot, Box, Brain, BrainCircuit, Cloud, Code2, Coffee, Container, Cpu, Database, FileCode, FileJson, Flame, Focus, Gamepad, Gem, GitFork, Globe, Image, Layout, Network, Package, Paintbrush, Palette, PenTool, Server, Ship, Smartphone, Sparkles, Terminal, TestTube, Workflow, Zap } from 'lucide-react'

const iconMap = {
  Code2, FileJson, Atom, Server, Database, Container, Cloud, Flame, Terminal,
  Paintbrush, PenTool, Globe, Coffee, Gem, Binary, GitFork, Smartphone, Layout,
  Palette, Box, Package, Focus, Ship, FileCode, Image, Gamepad, TestTube,
  Brain, BrainCircuit, Bot, Sparkles, Cpu, Network, Workflow, Zap,
}

const SkillGroup = ({ title, items }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-5 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110 dark:hover:shadow-glow [contain:layout]"
    >
      <div className="absolute inset-0 -z-0 bg-gradient-to-br from-indigo-500/[0.02] to-violet-500/[0.02] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-indigo-400/[0.04] dark:to-violet-400/[0.04]" />
      <h3 className="relative z-[1] text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-200">
        {title}
      </h3>
      <div className="relative z-[1] mt-3 flex flex-wrap gap-2">
        {items.map((item) => {
          const IconComponent = iconMap[item.icon]
          return (
            <span
              key={item.name}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/50 bg-white/80 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-indigo-200/50 hover:text-indigo-700 dark:border-slate-700/50 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:border-indigo-500/30 dark:hover:bg-slate-800/60 dark:hover:text-indigo-300"
            >
              {IconComponent && <IconComponent size={14} />}
              {item.name}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default SkillGroup
