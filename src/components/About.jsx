import { motion } from 'framer-motion'
import { GraduationCap, Target, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import useScrollReveal from '../hooks/useScrollReveal'

export default function About() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.1)
  const who = t('about.whoIAm.items')
  const eduItems = t('about.education.items')
  const goals = t('about.careerGoal.items')

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-12 md:mb-16"
        >
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-primary/80 mb-4">
            <span className="text-primary/50 mr-2">02</span>{t('nav.about')}
          </p>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-primary/60 flex-shrink-0" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-text">
              {t('about.title')}
            </h2>
          </div>
          <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-2xl mt-5">
            {t('about.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="card p-7 md:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary/80 mb-5">
                {t('about.whoIAm.title')}
              </p>
              <div className="space-y-4">
                {who.map((item, i) => (
                  <p
                    key={i}
                    className={i === 0
                      ? 'text-xl md:text-2xl text-text font-semibold tracking-tight leading-snug'
                      : 'text-text-muted text-[15px] md:text-base leading-relaxed pl-4 border-l-2 border-primary/15'}
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="card p-7 md:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                  <Target size={18} />
                </div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-muted">
                  {t('about.careerGoal.title')}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {goals.map((goal, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-muted border border-border text-sm text-text"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {goal}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="card p-7 md:p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-muted">Education</p>
                <h3 className="text-lg font-semibold text-text mt-1">{t('about.education.title')}</h3>
              </div>
            </div>

            <div className="space-y-0">
              {eduItems.map((item, i) => (
                <div key={i} className="relative pl-8 pb-8 last:pb-0 group">
                  {i !== eduItems.length - 1 && (
                    <span className="absolute left-[7px] top-3 bottom-0 w-px bg-border" aria-hidden="true" />
                  )}
                  <span className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-[3px] border-primary/30 bg-white group-hover:border-primary transition-colors" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="inline-block font-mono text-xs text-primary bg-primary/8 px-2.5 py-1 rounded-md">{item.year}</span>
                  </div>
                  <h4 className="text-text font-semibold text-base md:text-[17px] leading-snug">{item.school}</h4>
                  <div className="flex items-start gap-2 mt-2.5 text-text-muted">
                    <MapPin size={14} className="mt-0.5 flex-shrink-0 text-primary/60" />
                    <p className="text-sm leading-relaxed">{item.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
