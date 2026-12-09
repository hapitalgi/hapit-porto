import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function SectionWrapper({ id, title, subtitle, children, className = '', align = 'center' }) {
  const [ref, isVisible] = useScrollReveal(0.05)

  const alignCls = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  const barCls = align === 'left'
    ? 'ml-0'
    : align === 'right'
    ? 'ml-auto'
    : 'mx-auto'

  return (
    <section id={id} className={`section-padding relative ${className}`}>
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            variants={variants}
            custom={0}
            className={`flex flex-col gap-4 mb-16 ${alignCls[align]}`}
          >
            {title && (
              <div className="flex items-center gap-3">
                <span className={`h-1 w-10 rounded-full bg-primary ${align === 'center' ? 'hidden' : ''}`} />
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text">
                  {title}
                </h2>
              </div>
            )}
            <span className={`h-1 w-16 rounded-full bg-primary/40 ${barCls} ${align === 'center' ? 'block' : 'hidden'}`} />
            {subtitle && (
              <p className="text-text-muted text-lg max-w-2xl">{subtitle}</p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
