import { motion } from 'framer-motion'
import useScrollReveal from '../hooks/useScrollReveal'

const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export default function SkillCard({ title, skills, icon: Icon }) {
  const [ref, isVisible] = useScrollReveal(0.1)

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className="card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          className="p-2.5 rounded-xl accent-bg"
          whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.4 } }}
        >
          {Icon && <Icon size={22} className="text-primary" />}
        </motion.div>
        <h3 className="text-lg font-semibold text-text">{title}</h3>
      </div>
      <motion.div
        className="space-y-3"
        variants={staggerVariants}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        {skills.map((skill, i) => (
          <motion.div key={skill.name} variants={cardVariants}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text">{skill.name}</span>
              <span className="text-text-muted">{skill.level}%</span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={isVisible ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="h-full rounded-full bg-primary"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
