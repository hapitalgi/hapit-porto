import { motion } from 'framer-motion'
import { Trophy, Award, Medal, Star, BadgeCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const iconMap = [Trophy, Award, Medal, Star, BadgeCheck]

function AchievementCard({ achievement, icon: Icon, index, isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="card p-5 md:p-6 flex items-start gap-4"
    >
      <div className="w-11 h-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center flex-shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <h3 className="text-text font-semibold leading-snug mb-1.5">{achievement.title}</h3>
        <p className="text-text-muted text-sm leading-relaxed">{achievement.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Achievements() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.05)
  const items = t('achievements.items')

  return (
    <SectionWrapper
      id="achievements"
      eyebrow="06 / Recognition"
      title={t('achievements.title')}
      subtitle={t('achievements.subtitle')}
      align="left"
    >
      <div ref={ref} className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((a, i) => (
          <AchievementCard
            key={i}
            achievement={a}
            icon={iconMap[i % iconMap.length]}
            index={i}
            isVisible={isVisible}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
