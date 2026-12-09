import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Award, Calendar, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

function CertCard({ item, index, isVisible, t, onClick }) {
  const [imgError, setImgError] = useState(false)
  const imgSrc = `/aset/${item.img}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="card overflow-hidden cursor-pointer"
      whileHover={{ y: -4 }}
      onClick={onClick}
    >
      <div className="h-48 overflow-hidden">
        {!imgError ? (
          <img
            src={imgSrc}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <Award size={48} className="text-gray-400" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-text font-semibold mb-2">{item.title}</h3>
        <div className="flex items-center gap-2 text-text-muted text-sm mb-1">
          <Award size={14} />
          <span>{item.org}</span>
        </div>
        <p className="text-text-muted text-xs leading-relaxed mb-3 line-clamp-2">{item.desc}</p>
        <div className="flex items-center gap-2 text-text-muted text-sm mb-4">
          <Calendar size={14} />
          <span>{t('certifications.issued')} {item.year || '—'}</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => { e.stopPropagation(); onClick() }}
          className="w-full px-4 py-2 rounded-lg border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <ExternalLink size={14} />
          {t('certifications.viewCert')}
        </motion.button>
      </div>
    </motion.div>
  )
}

function CertModal({ cert, onClose }) {
  const modalRef = useRef(null)

  useEffect(() => {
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
      ref={modalRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === modalRef.current) onClose() }}
    >
      <motion.button
        whileHover={{ rotate: 90 }}
        onClick={onClose}
        className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-10"
      >
        <X size={24} />
      </motion.button>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          src={`/aset/${cert.img}`}
          alt={cert.title}
          className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
        />
        <p className="mt-4 text-white text-sm font-medium text-center px-4 py-2 rounded-xl bg-black/50">
          {cert.title}
        </p>
      </motion.div>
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
      title={t('certifications.title')}
      subtitle={t('certifications.subtitle')}
      align="right"
    >
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <CertCard
            key={i}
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
