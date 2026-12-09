import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const techLists = [
  ['Cisco Packet Tracer', 'VLAN', 'OSPF', 'DHCP', 'NAT', 'ACL', 'VPN'],
  ['Debian', 'Apache', 'Nginx', 'Bind9', 'SSH', 'Samba'],
  ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  ['WordPress', 'Apache', 'MariaDB', 'PHP', 'Linux'],
]

const colors = ['bg-primary', 'bg-cyan-600', 'bg-cyan-500', 'bg-cyan-700']
const icons = ['🌐', '🐧', '💻', '🔌']

function ProjectCard({ project, tech, color, icon, index, isVisible, t }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="card overflow-hidden"
      whileHover={{ y: -4 }}
    >
      <div className={`h-48 ${color} flex items-center justify-center`}>
        <span className="text-6xl">{icon}</span>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-text mb-2">{project.title}</h3>
        <p className="text-text-muted text-sm mb-4 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {tech.map((t) => (
            <span key={t} className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium">
              {t}
            </span>
          ))}
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <ExternalLink size={14} />
          {t('projects.liveDemo')}
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.05)
  const items = t('projects.items')

  return (
    <SectionWrapper
      id="projects"
      title={t('projects.title')}
      subtitle={t('projects.subtitle')}
      align="left"
    >
      <div ref={ref} className="grid sm:grid-cols-2 gap-6">
        {items.map((project, i) => (
          <ProjectCard
            key={i}
            project={project}
            tech={techLists[i]}
            color={colors[i]}
            icon={icons[i]}
            index={i}
            isVisible={isVisible}
            t={t}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
