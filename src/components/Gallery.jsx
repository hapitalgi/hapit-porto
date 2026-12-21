import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const galleryImages = [
  { file: 'Digital Conten.png', aspect: 'aspect-[4/3]' },
  { file: 'Peserta LKS.png', aspect: 'aspect-[4/5]' },
  { file: 'Berkunjung ke Kedutaan Canada.JPG', aspect: 'aspect-[4/3]' },
  { file: 'Pembacaan Quran Graduation.JPG', aspect: 'aspect-square' },
  { file: 'Berkunjung ke Kedutaan Jepang.png', aspect: 'aspect-[4/3]' },
  { file: 'Kegiatan Forum Osis Nasional.jpg', aspect: 'aspect-[4/3]' },
  { file: 'LKS Kab Bogor.jpg', aspect: 'aspect-[3/4]' },
  { file: 'Lomba LKS Kab Bogor.jpg', aspect: 'aspect-[4/5]' },
  { file: 'Peringkat III LKS Cyber.png', aspect: 'aspect-[4/5]' },
  { file: 'Trial Class Sistem Informasi Tel-U.jpg', aspect: 'aspect-[3/4]' },
  { file: 'Trial Class Telkom University.jpg', aspect: 'aspect-square' },
]

export default function Gallery() {
  const { t } = useLanguage()
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const [ref, isVisible] = useScrollReveal(0.05)
  const items = t('gallery.items')

  useEffect(() => {
    if (selectedIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null)
      if (e.key === 'ArrowRight') setSelectedIdx((p) => (p + 1) % items.length)
      if (e.key === 'ArrowLeft') setSelectedIdx((p) => (p - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedIdx, items.length])

  const selected = selectedIdx !== null ? items[selectedIdx] : null
  const selectedImg = selectedIdx !== null
    ? galleryImages[selectedIdx] || galleryImages[selectedIdx % galleryImages.length]
    : null

  return (
    <SectionWrapper
      id="gallery"
      eyebrow="07 / Moments"
      title={t('gallery.title')}
      subtitle={t('gallery.subtitle')}
      align="left"
    >
      <div ref={ref} className="relative">
        <div
          className={`columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 transition-all duration-300 ${
            showAll ? '' : 'max-h-[560px] overflow-hidden'
          }`}
        >
          {items.map((item, i) => {
            const img = galleryImages[i] || galleryImages[i % galleryImages.length]
            return (
              <motion.button
                key={i}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                onClick={() => setSelectedIdx(i)}
                className={`block w-full text-left break-inside-avoid group relative rounded-2xl overflow-hidden border border-border bg-surface-muted ${img.aspect}`}
                aria-label={`Open image: ${item.title}`}
              >
                <img
                  src={`/aset/Galeri/${encodeURIComponent(img.file)}`}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <h3 className="text-white font-semibold text-base md:text-lg leading-snug">{item.title}</h3>
                  <p className="text-white/75 text-sm mt-1 line-clamp-2">{item.desc}</p>
                </div>
              </motion.button>
            )
          })}
        </div>

        {!showAll && (
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg via-bg/90 to-transparent pointer-events-none" aria-hidden="true" />
        )}

        <div className={`relative ${showAll ? 'mt-8' : '-mt-6'} flex justify-center`}>
          <button
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-surface text-text font-medium hover:border-primary/30 hover:text-primary transition-colors shadow-sm"
          >
            {showAll ? t('gallery.showLess') : t('gallery.showMore')}
            {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selected && selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#0f141b]/94 backdrop-blur-md px-4 md:px-8 pt-24 pb-8 overflow-y-auto"
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onTouchStart={(e) => { e.currentTarget._x = e.touches[0].clientX }}
            onTouchEnd={(e) => {
              const startX = e.currentTarget._x
              if (typeof startX !== 'number') return
              const dx = e.changedTouches[0].clientX - startX
              if (dx < -50) setSelectedIdx((p) => (p + 1) % items.length)
              if (dx > 50) setSelectedIdx((p) => (p - 1 + items.length) % items.length)
            }}
          >
            <div className="max-w-6xl mx-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-4 md:gap-6 mb-6">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/45 mb-2">
                    Gallery / {String(selectedIdx + 1).padStart(2, '0')} — {String(items.length).padStart(2, '0')}
                  </p>
                  <h3 className="text-white text-xl md:text-2xl font-semibold leading-snug">{selected.title}</h3>
                  <p className="text-white/60 text-sm md:text-base mt-2 max-w-2xl">{selected.desc}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedIdx((p) => (p - 1 + items.length) % items.length) }}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 text-white transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedIdx((p) => (p + 1) % items.length) }}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 text-white transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <button
                    onClick={() => setSelectedIdx(null)}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/18 text-white transition-colors"
                    aria-label="Close gallery"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="flex justify-center"
                >
                  <img
                    src={`/aset/Galeri/${encodeURIComponent(selectedImg.file)}`}
                    alt={selected.title}
                    className="w-auto max-w-full max-h-[72vh] object-contain rounded-lg shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
