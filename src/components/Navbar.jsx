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
      setScrolled(window.scrollY > 50)
      const sections = navKeys.map((item) => item.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 150) {
            setActive(`#${sections[i]}`)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (href) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'shadow-md' : ''
      } bg-bg/95 backdrop-blur-md border-b border-border`}
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => handleClick('#hero')}
            className="text-xl font-bold text-text"
          >
            Hafids
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navKeys.map((item) => (
              <button
                key={item.href}
                onClick={() => handleClick(item.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  active === item.href
                    ? 'text-primary bg-primary/10'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {t(`nav.${item.key}`)}
              </button>
            ))}
            <button
              onClick={toggleLang}
              className="ml-2 p-2 rounded-lg border border-border text-text-muted hover:text-primary hover:border-primary/30 transition-all duration-300 text-sm flex items-center gap-1.5"
            >
              <Languages size={16} />
              <span className="font-medium">{lang === 'en' ? 'ID' : 'EN'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleLang}
              className="p-2 rounded-lg border border-border text-text-muted hover:text-primary transition-all duration-300 text-xs"
            >
              {lang === 'en' ? 'ID' : 'EN'}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-muted hover:text-text transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md"
          >
            <div className="px-5 py-4 space-y-2">
              {navKeys.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleClick(item.href)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    active === item.href
                      ? 'text-primary bg-primary/10'
                      : 'text-text-muted hover:text-text'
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
