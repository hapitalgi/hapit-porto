import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Camera, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const contactCards = [
  { icon: Mail, labelKey: 'contact.cards.0.label', value: 'alghifahri.hafids@gmail.com', href: 'mailto:alghifahri.hafids@gmail.com' },
  { icon: Phone, labelKey: 'contact.cards.1.label', value: '+62 815 7489 2206', href: 'https://wa.me/6281574892206' },
  { icon: Camera, labelKey: 'contact.cards.2.label', value: '@mhapit_', href: 'https://instagram.com/mhapit_' },
]

export default function Contact() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.05)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <SectionWrapper
      id="contact"
      title={t('contact.title')}
      subtitle={t('contact.subtitle')}
      align="left"
    >
      <div ref={ref} className="grid lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
        <div className="lg:col-span-2 space-y-4">
          {contactCards.map((card, i) => (
            <motion.a
              key={i}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card p-4 flex items-center gap-4"
            >
              <div className="p-2.5 rounded-xl accent-bg text-primary flex-shrink-0">
                <card.icon size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-text-muted text-xs">{t(card.labelKey)}</p>
                <p className="text-text text-sm font-medium truncate">{card.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={isVisible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-3"
        >
          <form onSubmit={handleSubmit} className="card p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-text-muted mb-1.5">{t('contact.form.name')}</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f1f3f6] border border-border text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm"
                  placeholder={t('contact.form.namePlaceholder')}
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-1.5">{t('contact.form.email')}</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f1f3f6] border border-border text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm"
                  placeholder={t('contact.form.emailPlaceholder')}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-text-muted mb-1.5">{t('contact.form.message')}</label>
              <textarea
                rows="4"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#f1f3f6] border border-border text-text placeholder-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm resize-none"
                placeholder={t('contact.form.messagePlaceholder')}
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-xl bg-primary text-white font-medium hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
            >
              {sent ? (
                <>{t('contact.form.sent')} <Send size={16} /></>
              ) : (
                <>{t('contact.form.send')} <Send size={16} /></>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
