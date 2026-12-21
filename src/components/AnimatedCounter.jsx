import useCountUp from '../hooks/useCountUp'

export default function AnimatedCounter({ end, suffix = '', label, icon: Icon }) {
  const [ref, count] = useCountUp(end)

  return (
    <div ref={ref} className="card p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-2">
            {count}
            <span className="text-primary">{suffix}</span>
          </div>
          <div className="text-text-muted text-sm leading-relaxed">{label}</div>
        </div>
        {Icon && (
          <div className="p-2.5 rounded-xl bg-primary/8 text-primary flex-shrink-0">
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  )
}
