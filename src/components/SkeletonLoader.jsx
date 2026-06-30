const shimmerBase = 'animate-shimmer bg-gradient-to-r from-slate-200/60 via-slate-200/90 to-slate-200/60 dark:from-slate-700/30 dark:via-slate-600/50 dark:to-slate-700/30 bg-[length:200%_100%] rounded-xl'

const ShimmerBlock = ({ className }) => (
  <div className={`${shimmerBase} ${className}`} />
)

const SkeletonLoader = () => {
  return (
    <div className="space-y-8 py-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 rounded-2xl border border-slate-200/50 bg-white/40 p-6 dark:border-slate-700/20 dark:bg-slate-900/40">
          <ShimmerBlock className="h-5 w-32" />
          <ShimmerBlock className="h-10 w-3/4" />
          <ShimmerBlock className="h-5 w-1/2" />
          <ShimmerBlock className="h-20 w-full" />
          <div className="flex gap-3">
            <ShimmerBlock className="h-12 w-32" />
            <ShimmerBlock className="h-12 w-32" />
          </div>
        </div>
        <div className="space-y-4 rounded-2xl border border-slate-200/50 bg-white/40 p-5 dark:border-slate-700/20 dark:bg-slate-900/40">
          <ShimmerBlock className="aspect-[16/10] w-full" />
          <ShimmerBlock className="h-4 w-24" />
          <ShimmerBlock className="h-6 w-3/4" />
          <ShimmerBlock className="h-12 w-full" />
          <div className="grid grid-cols-2 gap-3">
            <ShimmerBlock className="h-16 w-full" />
            <ShimmerBlock className="h-16 w-full" />
          </div>
        </div>
      </div>

      {[1, 2].map((section) => (
        <div key={section} className="space-y-4">
          <ShimmerBlock className="h-5 w-24" />
          <ShimmerBlock className="h-8 w-1/2" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <ShimmerBlock className="h-32 w-full" />
            <ShimmerBlock className="h-32 w-full" />
            <ShimmerBlock className="h-32 w-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default SkeletonLoader
