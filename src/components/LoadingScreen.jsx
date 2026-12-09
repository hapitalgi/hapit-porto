import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

const GALLERY = [
  'Digital Conten.png',
  'Peserta LKS.png',
  'Berkunjung ke Kedutaan Canada.JPG',
  'Pembacaan Quran Graduation.JPG',
  'Berkunjung ke Kedutaan Jepang.png',
  'Kegiatan Forum Osis Nasional.jpg',
  'LKS Kab Bogor.jpg',
  'Lomba LKS Kab Bogor.jpg',
  'Trial Class Sistem Informasi Tel-U.jpg',
  'Trial Class Telkom University.jpg',
]

const ROTATIONS = [-7, -3, 0, 3, 7, -4]

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function LoadingScreen() {
  const { t } = useLanguage()
  const [grid, setGrid] = useState(() => shuffle(GALLERY).slice(0, 6))

  useEffect(() => {
    const interval = setInterval(() => {
      setGrid(shuffle(GALLERY).slice(0, 6))
    }, 800)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="grid grid-cols-3 gap-3 sm:gap-6 mb-10"
      >
        {grid.map((file, i) => (
          <motion.div
            key={`card-${i}`}
            animate={{ y: [0, -14, 0], rotate: [0, i % 2 === 0 ? 3 : -3, i % 2 === 0 ? -2 : 2, 0] }}
            transition={{ duration: 4 + (i % 4) * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.25 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.6, rotate: ROTATIONS[i] * 2 }}
              animate={{ opacity: 1, scale: 1, rotate: ROTATIONS[i] }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white p-1.5 rounded-lg shadow-xl"
            >
              <div className="relative w-28 h-28 sm:w-40 sm:h-40 md:w-44 md:h-44 overflow-hidden rounded">
                <AnimatePresence>
                  <motion.img
                    key={file}
                    src={`/aset/Galeri/${encodeURIComponent(file)}`}
                    alt=""
                    initial={{ opacity: 0, scale: 1.2 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <div className="flex items-center gap-3">
        <motion.div
          className="w-5 h-5 rounded-full border-2 border-primary/30 border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-mono text-sm tracking-wider"
        >
          {t('loading')}
        </motion.p>
      </div>
    </motion.div>
  )
}
