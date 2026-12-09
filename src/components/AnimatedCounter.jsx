import useCountUp from '../hooks/useCountUp'

export default function AnimatedCounter({ end, suffix = '', label, icon: Icon }) {
  const [ref, count] = useCountUp(end)

  return (
    <div ref={ref} className="card p-6 text-center">
      {Icon && (
        <div className="inline-flex p-3 rounded-xl accent-bg text-primary mb-4">
          <Icon size={28} />
        </div>
      )}
      <div className="text-3xl md:text-4xl font-bold text-text mb-1">
        {count}
        {suffix}
      </div>
      <div className="text-text-muted text-sm">{label}</div>
    </div>
  )
}
