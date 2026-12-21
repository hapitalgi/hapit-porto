import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, Camera, Mail } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const socials = [
  { icon: Camera, href: 'https://instagram.com/mhapit_', label: 'Instagram' },
  { icon: Mail, href: 'mailto:alghifahri.hafids@gmail.com', label: 'Email' },
]

export default function Footer() {
  const { t } = useLanguage()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-border bg-bg">
      <div className="max-w-7xl mx-auto px-5 py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-text font-semibold tracking-tight">Muhammad Hafids Alghifahri</p>
            <p className="text-text-muted text-sm mt-1">
              {t('footer.builtWith')} React & Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="w-10 h-10 rounded-xl border border-border bg-surface text-text-muted hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-center"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-text-muted text-sm">
            {t('footer.credit')} <span className="text-text font-medium">Muhammad Hafids Alghifahri</span>
          </p>
          <p className="text-text-muted text-xs font-mono tracking-wide">© {new Date().getFullYear()}</p>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-surface border border-border text-primary shadow-lg hover:border-primary/30 transition-colors z-40"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  )
}
