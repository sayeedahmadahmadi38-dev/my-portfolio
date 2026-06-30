import { ArrowUpRight } from 'lucide-react'

const ProjectCard = ({ title, description, image, link: rawLink, tags = [] }) => {
  const link = rawLink && !/^https?:\/\//i.test(rawLink) ? `https://${rawLink}` : rawLink
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-800/35 dark:shadow-lg dark:shadow-black/15 dark:backdrop-blur-sm dark:hover:border-slate-600 dark:hover:brightness-110 dark:hover:shadow-glow [contain:layout]"
    >
      <div className="absolute inset-0 -z-0 bg-gradient-to-br from-indigo-500/[0.02] to-violet-500/[0.02] opacity-0 transition-opacity duration-500 dark:from-indigo-400/[0.04] dark:to-violet-400/[0.04]" />
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800/35">
        {image ? (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </>
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-400/20 to-violet-500/20 dark:from-indigo-400/10 dark:to-violet-500/10">
              <ArrowUpRight size={24} className="text-slate-400 dark:text-slate-500" />
            </div>
          </div>
        )}
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-700 opacity-0 shadow-sm backdrop-blur transition-all duration-200 hover:bg-white group-hover:opacity-100 dark:bg-slate-800/50 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={`Visit ${title}`}
          >
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-200">
          {description}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md border border-slate-200/50 bg-white/60 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700/50 dark:bg-slate-800/35 dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
