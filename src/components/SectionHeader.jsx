const SectionHeader = ({ eyebrow, title, description }) => {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/40 bg-indigo-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:border-indigo-500/25 dark:bg-indigo-500/15 dark:text-indigo-300">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-500 dark:text-slate-300">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeader
