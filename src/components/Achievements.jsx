import { motion } from 'framer-motion'
import { Trophy, Award, Medal, Star, BadgeCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const iconMap = [Trophy, Award, Medal, Star, BadgeCheck]

function AchievementCard({ achievement, icon: Icon, index, isVisible }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={isVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="card p-5 flex items-start gap-4"
      whileHover={{ y: -3 }}
    >
      <div className="p-3 rounded-xl accent-bg text-primary flex-shrink-0">
        <Icon size={22} className="text-primary" />
      </div>
      <div>
        <h3 className="text-text font-semibold mb-1">{achievement.title}</h3>
        <p className="text-text-muted text-sm">{achievement.desc}</p>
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
      title={t('achievements.title')}
      subtitle={t('achievements.subtitle')}
      align="right"
    >
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {items.map((a, i) => (
          <AchievementCard
            key={i}
            achievement={a}
            icon={iconMap[i]}
            index={i}
            isVisible={isVisible}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
