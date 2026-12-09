import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const roles = [
  'TKJT Student',
  'Network Engineer',
  'Linux Enthusiast',
  'Cybersecurity Learner',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  const { t } = useLanguage()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleScroll = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark"
    >
      <motion.div
        className="relative z-10 px-5 max-w-5xl w-full mx-auto pt-20 md:pt-24 text-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col md:flex-row items-center md:items-center gap-8 md:gap-12">
          <motion.div
            variants={itemVariants}
            className="relative flex-shrink-0"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden border-4 border-dark-border shadow-2xl">
                <img
                  src="/aset/Foto-profile.png"
                  alt="Muhammad Hafids Alghifahri"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-2 -right-2 w-9 h-9 bg-green-500 rounded-full border-[4px] border-dark flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="w-1.5 h-1.5 bg-white rounded-full" />
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex-1 text-center md:text-left">
            <motion.p
              className="text-primary font-mono text-sm md:text-base mb-3 tracking-wider"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {'< '}{t('hero.hi')}{' />'}
            </motion.p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-dark-text mb-4 leading-tight">
              {t('hero.name')}
              <br />
              <motion.span
                className="text-primary inline-block"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {t('hero.name2')}
              </motion.span>
            </h1>

            <div className="h-8 md:h-10 overflow-hidden">
              <motion.p
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="text-lg md:text-xl text-dark-text-muted font-medium"
              >
                {roles[roleIndex]}
              </motion.p>
            </div>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className="mt-10">
          <p className="text-dark-text-muted text-lg md:text-2xl leading-relaxed">
            {t('hero.intro')}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const a = document.createElement('a')
              a.href = '/aset/CV/CURRICULUM VITAE HAFIDS.pdf'
              a.download = 'CURRICULUM VITAE HAFIDS.pdf'
              document.body.appendChild(a)
              a.click()
              document.body.removeChild(a)
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium transition-all duration-300 cursor-pointer"
          >
            <Download size={18} />
            {t('hero.downloadCv')}
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-dark-border text-dark-text font-medium hover:border-primary/30 hover:text-primary transition-all duration-300"
          >
            <Mail size={18} />
            {t('hero.contactMe')}
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={handleScroll}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-primary transition-colors cursor-pointer"
      >
        <ChevronDown size={28} />
      </motion.button>
    </section>
  )
}
