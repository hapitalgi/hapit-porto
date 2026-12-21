import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Award, Calendar, X, Building2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

function CertCard({ item, index, isVisible, t, onClick }) {
  const [imgError, setImgError] = useState(false)
  const imgSrc = `/aset/${item.img}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="card overflow-hidden cursor-pointer flex flex-col group"
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() } }}
      tabIndex={0}
      role="button"
      aria-label={`${t('certifications.viewCert')}: ${item.title}`}
    >
      <div className="aspect-[4/3] overflow-hidden bg-surface-muted border-b border-border relative">
        {!imgError ? (
          <img
            src={imgSrc}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-muted">
            <Award size={40} />
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/92 backdrop-blur-sm border border-border text-xs font-mono text-text shadow-sm">
            <Calendar size={12} className="text-primary" />
            {item.year || '—'}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start gap-2 text-text-muted text-sm mb-3">
          <Building2 size={15} className="mt-0.5 flex-shrink-0 text-primary/70" />
          <span className="leading-relaxed">{item.org}</span>
        </div>
        <h3 className="text-text font-semibold text-lg leading-snug mb-3">{item.title}</h3>
        <p className="text-text-muted text-sm leading-relaxed mb-5 line-clamp-3 flex-1">{item.desc}</p>
        <div className="pt-4 border-t border-border mt-auto">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
            <ExternalLink size={14} />
            {t('certifications.viewCert')}
          </span>
        </div>
      </div>
    </motion.article>
  )
}

function CertModal({ cert, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[80] bg-[#0f141b]/92 backdrop-blur-md px-4 md:px-8 pt-24 pb-8 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-6 mb-6">
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/45 mb-2">Certificate Preview</p>
              <h3 className="text-white text-xl md:text-2xl font-semibold leading-snug">{cert.title}</h3>
              <p className="text-white/60 text-sm md:text-base mt-2">{cert.org}</p>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              className="flex-shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 text-white transition-colors"
              aria-label="Close certificate preview"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src={`/aset/${cert.img}`}
              alt={cert.title}
              className="w-auto max-w-full max-h-[72vh] object-contain rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.05)
  const [selected, setSelected] = useState(null)
  const items = t('certifications.items')

  return (
    <SectionWrapper
      id="certifications"
      eyebrow="04 / Credentials"
      title={t('certifications.title')}
      subtitle={t('certifications.subtitle')}
      align="left"
    >
      <div ref={ref} className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <CertCard
            key={`${item.title}-${i}`}
            item={item}
            index={i}
            isVisible={isVisible}
            t={t}
            onClick={() => setSelected(item)}
          />
        ))}
      </div>

      <AnimatePresence>
        {selected && <CertModal cert={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </SectionWrapper>
  )
}
