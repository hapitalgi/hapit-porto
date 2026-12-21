import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Languages } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const navKeys = [
  { key: 'home', href: '#hero' },
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'certifications', href: '#certifications' },
  { key: 'projects', href: '#projects' },
  { key: 'contact', href: '#contact' },
]

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
      const sections = navKeys.map((item) => item.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 140) {
            setActive(`#${sections[i]}`)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  const handleClick = (href) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-border shadow-sm'
          : 'bg-white/78 backdrop-blur-sm border-border/60'
      }`}
      aria-label="Primary navigation"
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => handleClick('#hero')}
            className="group flex items-center gap-2 text-text"
            aria-label="Go to top"
          >
            <span className="font-mono text-sm text-primary tracking-wide">&lt;H/&gt;</span>
            <span className="text-base font-semibold tracking-tight">Hafids</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navKeys.map((item) => (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                aria-current={active === item.href ? 'true' : undefined}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  active === item.href
                    ? 'text-primary bg-primary/10'
                    : 'text-text-muted hover:text-text hover:bg-black/[0.03]'
                }`}
              >
                {t(`nav.${item.key}`)}
              </button>
            ))}
            <button
              onClick={toggleLang}
              className="ml-3 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-text-muted hover:text-primary hover:border-primary/30 transition-colors duration-200 text-sm"
              aria-label={lang === 'en' ? 'Switch to Indonesian' : 'Switch to English'}
            >
              <Languages size={15} />
              <span className="font-medium">{lang === 'en' ? 'ID' : 'EN'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleLang}
              className="px-2.5 py-2 rounded-lg border border-border text-text-muted hover:text-primary transition-colors duration-200 text-xs font-medium"
              aria-label={lang === 'en' ? 'Switch to Indonesian' : 'Switch to English'}
            >
              {lang === 'en' ? 'ID' : 'EN'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-muted hover:text-text transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-white/96 backdrop-blur-md overflow-hidden"
          >
            <div className="px-5 py-4 space-y-1">
              {navKeys.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleClick(item.href)}
                  aria-current={active === item.href ? 'true' : undefined}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active === item.href
                      ? 'text-primary bg-primary/10'
                      : 'text-text-muted hover:text-text hover:bg-black/[0.03]'
                  }`}
                >
                  {t(`nav.${item.key}`)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
