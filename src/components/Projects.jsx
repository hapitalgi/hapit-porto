import { motion } from 'framer-motion'
import { Network, Server, Globe, Boxes, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const projectMeta = [
  { icon: Network, label: 'Network Infrastructure', tech: ['Cisco Packet Tracer', 'VLAN', 'OSPF', 'DHCP', 'NAT', 'ACL', 'VPN'] },
  { icon: Server, label: 'System Administration', tech: ['Debian', 'Apache', 'Nginx', 'Bind9', 'SSH', 'Samba'] },
  { icon: Globe, label: 'Web Development', tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'] },
  { icon: Boxes, label: 'Server Deployment', tech: ['WordPress', 'Apache', 'MariaDB', 'PHP', 'Linux'] },
]

function ProjectCard({ project, meta, index, isVisible, t }) {
  const Icon = meta.icon

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="card overflow-hidden group h-full flex flex-col"
    >
      <div className="p-6 md:p-7 border-b border-border bg-gradient-to-br from-primary/[0.06] via-transparent to-transparent">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-white border border-border text-primary flex items-center justify-center shadow-sm">
            <Icon size={22} />
          </div>
          <span className="font-mono text-xs text-text-muted bg-surface-muted px-3 py-1.5 rounded-lg border border-border">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary/80 mb-2">
          {meta.label}
        </p>
        <h3 className="text-xl md:text-2xl font-semibold text-text tracking-tight leading-snug">{project.title}</h3>
      </div>

      <div className="p-6 md:p-7 flex flex-col flex-1">
        <p className="text-text-muted text-sm md:text-[15px] leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {meta.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg bg-surface-muted border border-border text-text-muted text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5 border-t border-border flex items-center justify-between gap-4">
          <p className="text-xs text-text-muted leading-relaxed">
            {t('projects.statusNote')}
          </p>
          <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/8 text-primary text-xs font-medium whitespace-nowrap border border-primary/10">
            {t('projects.liveDemo')}
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.05)
  const items = t('projects.items')

  return (
    <SectionWrapper
      id="projects"
      eyebrow="05 / Selected Work"
      title={t('projects.title')}
      subtitle={t('projects.subtitle')}
      align="left"
    >
      <div ref={ref} className="grid lg:grid-cols-2 gap-6">
        {items.map((project, i) => (
          <ProjectCard
            key={i}
            project={project}
            meta={projectMeta[i] || projectMeta[0]}
            index={i}
            isVisible={isVisible}
            t={t}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
