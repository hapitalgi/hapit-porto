import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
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
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx, items.length])

  const selected = selectedIdx !== null ? items[selectedIdx] : null
  const selectedImg = selectedIdx !== null
    ? galleryImages[selectedIdx] || galleryImages[selectedIdx % galleryImages.length]
    : null

  return (
    <SectionWrapper
      id="gallery"
      title={t('gallery.title')}
      subtitle={t('gallery.subtitle')}
      align="left"
    >
      <div ref={ref} className="relative">
        <div
          className={`columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4 ${
            showAll ? '' : 'max-h-[520px] overflow-hidden'
          }`}
        >
          {items.map((item, i) => {
            const img = galleryImages[i] || galleryImages[i % galleryImages.length]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                onClick={() => setSelectedIdx(i)}
                className={`break-inside-avoid cursor-pointer group relative rounded-2xl overflow-hidden ${img.aspect}`}
              >
                <img
                  src={`/aset/Galeri/${encodeURIComponent(img.file)}`}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/60 pointer-coarse:bg-black/40 transition-all duration-500 flex items-center justify-center p-5">
                  <div className="text-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100 transition-all duration-400 ease-out">
                    <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                    <p className="text-white/70 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <AnimatePresence>
          {!showAll && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAll(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer"
            >
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center gap-2 text-white font-semibold text-lg sm:text-xl px-7 py-3 rounded-full border border-white/40 bg-black/30 backdrop-blur-sm"
              >
                {t('gallery.showMore')}
                <ChevronDown size={20} />
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected && selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-5"
            onClick={() => setSelectedIdx(null)}
            onTouchStart={(e) => { e.currentTarget._x = e.touches[0].clientX }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - e.currentTarget._x
              if (dx < -50) setSelectedIdx((p) => (p + 1) % items.length)
              if (dx > 50) setSelectedIdx((p) => (p - 1 + items.length) % items.length)
            }}
          >
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors z-10"
            >
              <X size={28} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); setSelectedIdx((p) => (p - 1 + items.length) % items.length) }}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedIdx((p) => (p + 1) % items.length) }}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
            >
              <ChevronRight size={28} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIdx}
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -60, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={`/aset/Galeri/${encodeURIComponent(selectedImg.file)}`}
                  alt={selected.title}
                  className="max-h-[70vh] w-auto max-w-full mx-auto rounded-2xl shadow-2xl"
                />
                <div className="flex items-baseline justify-between gap-4 mt-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">{selected.title}</h2>
                    <p className="text-gray-400">{selected.desc}</p>
                  </div>
                  <span className="text-sm text-white/40 whitespace-nowrap">
                    {selectedIdx + 1} / {items.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
