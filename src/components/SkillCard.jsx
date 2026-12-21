import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'
import { useLanguage } from '../context/LanguageContext'

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function levelLabel(level, lang) {
  if (level >= 85) return lang === 'id' ? 'Mahir' : 'Advanced'
  if (level >= 65) return lang === 'id' ? 'Cakap' : 'Proficient'
  return lang === 'id' ? 'Dasar' : 'Familiar'
}

export default function SkillCard({ title, skills, icon: Icon }) {
  const [ref, isVisible] = useScrollReveal(0.1)
  const { lang } = useLanguage()

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className="card p-6 md:p-7 h-full"
    >
      <div className="flex items-start justify-between gap-4 mb-7 pb-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            {Icon && <Icon size={22} />}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text tracking-tight">{title}</h3>
            <p className="text-xs text-text-muted mt-0.5">{skills.length} {lang === 'id' ? 'kemampuan' : 'skills'}</p>
          </div>
        </div>
        <span className="font-mono text-[11px] text-primary/70 bg-primary/6 px-2.5 py-1 rounded-md border border-primary/10">
          {lang === 'id' ? 'Teknis' : 'Technical'}
        </span>
      </div>

      <div className="space-y-4">
        {skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <span className="text-sm text-text font-medium">{skill.name}</span>
              <span className="text-[11px] font-mono tracking-wide text-text-muted">{levelLabel(skill.level, lang)}</span>
            </div>
            <div className="h-2 bg-surface-muted rounded-full overflow-hidden border border-border/60">
              <motion.div
                initial={{ width: 0 }}
                animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
