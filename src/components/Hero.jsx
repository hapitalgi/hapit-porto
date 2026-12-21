import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ArrowRight, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const roles = [
  'TKJT Student',
  'Network Engineer',
  'Linux Enthusiast',
  'Cybersecurity Learner',
]

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function Burst({ show }) {
  const pieces = Array.from({ length: 12 })
  return (
    <AnimatePresence>
      {show && (
        <span className="pointer-events-none absolute inset-0 z-20">
          {pieces.map((_, i) => {
            const angle = (i / pieces.length) * Math.PI * 2
            const distance = 34 + (i % 3) * 14
            const x = Math.cos(angle) * distance
            const y = Math.sin(angle) * distance
            return (
              <motion.span
                key={i}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                animate={{ opacity: 0, x, y, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -ml-1 -mt-1 rounded-full"
                style={{ backgroundColor: i % 2 === 0 ? '#0e8a9a' : '#7fd6df' }}
              />
            )
          })}
        </span>
      )}
    </AnimatePresence>
  )
}

export default function Hero() {
  const { t } = useLanguage()
  const [roleIndex, setRoleIndex] = useState(0)
  const [bursts, setBursts] = useState({ download: 0, contact: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  const triggerBurst = (key) => {
    setBursts((b) => ({ ...b, [key]: b[key] + 1 }))
  }

  const handleContact = () => {
    triggerBurst('contact')
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 180)
  }

  const handleDownload = () => {
    triggerBurst('download')
  }

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-bg">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 right-[-6rem] w-[28rem] h-[28rem] bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-[-4rem] w-[20rem] h-[20rem] bg-cyan-100/70 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-5 pt-28 pb-20 md:pt-32 md:pb-24"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-10 items-center">
          <div>
            <motion.p variants={item} className="font-mono text-sm tracking-[0.18em] text-primary/90 mb-6">
              {t('hero.hi')}
            </motion.p>

            <motion.h1 variants={item} className="text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-bold tracking-tight text-text leading-[0.95]">
              <span className="block sm:whitespace-nowrap">Muhammad Hafids</span>
              <span className="block sm:whitespace-nowrap text-primary mt-2">Alghifahri</span>
            </motion.h1>

            <motion.div variants={item} className="mt-7 min-h-[2.75rem]">
              <motion.div
                key={roleIndex}
                initial={{ y: 24, opacity: 0, filter: 'blur(6px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="inline-flex items-center gap-3"
              >
                <span className="h-px w-8 bg-primary/60" />
                <p className="text-xl md:text-2xl text-text-muted font-medium tracking-tight">
                  {roles[roleIndex]}
                </p>
              </motion.div>
            </motion.div>

            <motion.p variants={item} className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-text-muted">
              {t('hero.intro')}
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href="/aset/CV/CURRICULUM VITAE HAFIDS.pdf"
                download="CURRICULUM VITAE HAFIDS.pdf"
                onClick={handleDownload}
                className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-medium hover:bg-[var(--color-accent-hover)] transition-colors duration-200 shadow-sm overflow-visible"
              >
                <Burst key={bursts.download} show={bursts.download > 0} />
                <Download size={18} />
                {t('hero.downloadCv')}
              </motion.a>

              <motion.button
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleContact}
                className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border bg-white text-text font-medium hover:border-primary/30 hover:text-primary transition-colors duration-200 overflow-visible"
              >
                <Burst key={bursts.contact} show={bursts.contact > 0} />
                {t('hero.contactMe')}
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>

            <motion.div variants={item} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-muted">
              <span>Networking</span>
              <span className="text-border">•</span>
              <span>Linux</span>
              <span className="text-border">•</span>
              <span>Cybersecurity</span>
            </motion.div>
          </div>

          <motion.div variants={item} className="relative lg:justify-self-end w-full max-w-[430px]">
            <motion.div
              className="absolute -inset-3 rounded-[2rem] border border-primary/15"
              animate={{ rotate: [0, 1.2, 0, -1.2, 0], scale: [1, 1.01, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />
            <motion.div
              className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-primary/10"
              animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />
            <motion.div
              className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full bg-amber-100 border border-amber-200/60"
              animate={{ y: [0, 10, 0], x: [0, 6, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />

            <motion.div
              className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden border border-border bg-surface-muted shadow-[0_20px_50px_rgba(24,33,43,0.10)]"
              whileHover={{ scale: 1.02, rotate: -0.8 }}
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
            >
              <motion.img
                src="/aset/Foto-profile.png"
                alt="Muhammad Hafids Alghifahri"
                className="w-full h-full object-cover object-top"
                fetchPriority="high"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <button
        onClick={() => handleScroll('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-2 text-text-muted hover:text-primary transition-colors"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={20} />
        </motion.span>
      </button>
    </section>
  )
}
