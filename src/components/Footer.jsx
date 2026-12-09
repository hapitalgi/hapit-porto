import { motion } from 'framer-motion'
import { ArrowUp, Camera, Mail, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const socials = [
  { icon: Camera, href: 'https://instagram.com/mhapit_', label: 'Instagram' },
  { icon: Mail, href: 'mailto:alghifahri.hafids@gmail.com', label: 'Email' },
]

export default function Footer() {
  const { t } = useLanguage()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-border">
      <div className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl card text-text-muted hover:text-primary transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-text-muted text-sm text-center">
            {t('footer.credit')}{' '}
            <span className="text-text font-medium">Muhammad Hafids Alghifahri</span>
          </p>

          <p className="text-gray-500 text-xs flex items-center gap-1">
            {t('footer.builtWith')} <Heart size={12} className="text-red-500 fill-red-500" /> React & Tailwind CSS
          </p>
        </div>
      </div>

      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-6 right-6 p-3 rounded-full card border border-border text-primary hover:border-primary/50 transition-all duration-300 z-40 cursor-pointer"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  )
}
