import { motion } from 'framer-motion'
import { GraduationCap, Target, CircleUser, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import useScrollReveal from '../hooks/useScrollReveal'

export default function About() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.1)
  const eduItems = t('about.education.items')

  const cards = [
    {
      icon: CircleUser,
      title: t('about.whoIAm.title'),
      items: t('about.whoIAm.items'),
    },
    {
      icon: GraduationCap,
      title: t('about.education.title'),
      items: eduItems,
      isEducation: true,
    },
    {
      icon: Target,
      title: t('about.careerGoal.title'),
      items: t('about.careerGoal.items'),
    },
  ]

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text">
              {t('about.title')}
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mt-4">
            {t('about.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="card p-6"
            >
              <div className="inline-flex p-3 rounded-xl accent-bg text-primary mb-4">
                <card.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-text mb-4">{card.title}</h3>

              {card.isEducation ? (
                <div className="space-y-4">
                  {card.items.map((item, i) => (
                    <div key={i} className="border-l-2 border-primary/30 pl-3">
                      <span className="text-xs font-mono text-primary block">{item.year}</span>
                      <h4 className="text-text text-sm font-medium mt-0.5">{item.school}</h4>
                      <div className="flex items-start gap-1 mt-1">
                        <MapPin size={12} className="mt-0.5 flex-shrink-0 text-primary/60" />
                        <span className="text-text-muted text-xs">{item.address}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-2">
                  {card.items.map((item, i) => (
                    <li key={i} className="text-text-muted text-sm flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-primary/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
