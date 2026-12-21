import { FolderGit2, Award, Wifi, Clock } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import AnimatedCounter from './AnimatedCounter'

const icons = [FolderGit2, Award, Wifi, Clock]
const statValues = [
  { end: 15, suffix: '+' },
  { end: 10, suffix: '+' },
  { end: 50, suffix: '+' },
  { end: 1000, suffix: '+' },
]

export default function Statistics() {
  const { t } = useLanguage()
  const items = t('statistics.items')

  return (
    <SectionWrapper
      id="statistics"
      eyebrow="08 / At a Glance"
      title={t('statistics.title')}
      subtitle={t('statistics.subtitle')}
      align="left"
    >
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {items.map((stat, i) => (
          <AnimatedCounter
            key={i}
            end={statValues[i].end}
            suffix={statValues[i].suffix}
            label={stat.label}
            icon={icons[i]}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
