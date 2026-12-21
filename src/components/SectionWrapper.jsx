import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

const variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function SectionWrapper({ id, eyebrow, title, subtitle, children, className = '', align = 'left' }) {
  const [ref, isVisible] = useScrollReveal(0.05)

  const alignCls = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  const isLeft = align === 'left'
  const isRight = align === 'right'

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
            className={`mb-12 md:mb-16 flex flex-col gap-4 ${alignCls[align]}`}
          >
            {eyebrow && (
              <p className="font-mono text-xs tracking-[0.18em] uppercase text-primary/80">
                {eyebrow}
              </p>
            )}
            {title && (
              <div className={`flex items-center gap-4 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : ''}`}>
                {isLeft && <span className="h-px w-10 bg-primary/60 flex-shrink-0" />}
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-text">
                  {title}
                </h2>
                {isRight && <span className="h-px w-10 bg-primary/60 flex-shrink-0" />}
              </div>
            )}
            {subtitle && (
              <p className={`text-text-muted text-base md:text-lg leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}
