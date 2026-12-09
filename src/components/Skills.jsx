import { Network, Terminal, Wrench } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import SkillCard from './SkillCard'

const skillCategories = [
  {
    titleKey: 'networking',
    icon: Network,
    color: 'cyan',
    skills: [
      { name: 'Cisco', level: 85 },
      { name: 'MikroTik', level: 80 },
      { name: 'VLAN', level: 90 },
      { name: 'Routing', level: 85 },
      { name: 'Switching', level: 85 },
      { name: 'OSPF', level: 75 },
      { name: 'NAT', level: 90 },
      { name: 'DHCP', level: 90 },
      { name: 'VPN', level: 40 },
      { name: 'ACL', level: 90 },
    ],
  },
  {
    titleKey: 'linux',
    icon: Terminal,
    color: 'blue',
    skills: [
      { name: 'Debian', level: 85 },
      { name: 'Ubuntu', level: 50 },
      { name: 'Apache', level: 80 },
      { name: 'Nginx', level: 75 },
      { name: 'Bind9 DNS', level: 70 },
      { name: 'SSH', level: 90 },
    ],
  },
  {
    titleKey: 'tools',
    icon: Wrench,
    color: 'cyan',
    skills: [
      { name: 'Git', level: 80 },
      { name: 'GitHub', level: 80 },
      { name: 'Figma', level: 65 },
      { name: 'Wireshark', level: 75 },
      { name: 'Cisco Packet Tracer', level: 90 },
      { name: 'Burp Suite', level: 60 },
    ],
  },
]

export default function Skills() {
  const { t } = useLanguage()

  return (
    <SectionWrapper
      id="skills"
      title={t('skills.title')}
      subtitle={t('skills.subtitle')}
      align="left"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat) => (
          <SkillCard
            key={cat.titleKey}
            title={t(`skills.categories.${cat.titleKey}`)}
            icon={cat.icon}
            color={cat.color}
            skills={cat.skills}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
