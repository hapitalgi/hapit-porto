import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Camera, Send, ArrowUpRight, MessageCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import SectionWrapper from './SectionWrapper'
import useScrollReveal from '../hooks/useScrollReveal'

const contactCards = [
  { icon: Mail, labelKey: 'contact.cards.0.label', value: 'alghifahri.hafids@gmail.com', href: 'mailto:alghifahri.hafids@gmail.com', note: 'Email' },
  { icon: Phone, labelKey: 'contact.cards.1.label', value: '+62 815 7489 2206', href: 'https://wa.me/6281574892206', note: 'WhatsApp' },
  { icon: Camera, labelKey: 'contact.cards.2.label', value: '@mhapit_', href: 'https://instagram.com/mhapit_', note: 'Instagram' },
]

export default function Contact() {
  const { t } = useLanguage()
  const [ref, isVisible] = useScrollReveal(0.05)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus({ type: 'sending', message: t('contact.form.sending') })

    try {
      const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      )
      window.location.href = `mailto:alghifahri.hafids@gmail.com?subject=${subject}&body=${body}`
      setStatus({ type: 'success', message: t('contact.form.sent') })
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus({ type: 'error', message: t('contact.form.error') })
    }
  }

  return (
    <SectionWrapper
      id="contact"
      eyebrow="09 / Contact"
      title={t('contact.title')}
      subtitle={t('contact.subtitle')}
      align="left"
    >
      <div ref={ref} className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-10 items-start">
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="card p-7 md:p-8 bg-gradient-to-br from-primary/[0.06] via-white to-white"
          >
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
              <MessageCircle size={22} />
            </div>
            <h3 className="text-xl font-semibold text-text tracking-tight mb-2">
              {t('contact.title')}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </motion.div>

          <div className="space-y-4">
            {contactCards.map((card, i) => (
              <motion.a
                key={card.href}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 16 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 + i * 0.08 }}
                className="card p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <card.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-text-muted text-xs font-mono tracking-wide uppercase">{t(card.labelKey)}</p>
                    <p className="text-text text-sm md:text-base font-medium truncate mt-1">{card.value}</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
              </motion.a>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-5">
            <div className="pb-5 border-b border-border">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary/80 mb-2">Message</p>
              <p className="text-sm text-text-muted">{t('contact.form.note')}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-text mb-2">
                  {t('contact.form.name')}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-surface-muted border border-border text-text placeholder:text-text-muted/70 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  placeholder={t('contact.form.namePlaceholder')}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-text mb-2">
                  {t('contact.form.email')}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-surface-muted border border-border text-text placeholder:text-text-muted/70 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  placeholder={t('contact.form.emailPlaceholder')}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-text mb-2">
                {t('contact.form.message')}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-surface-muted border border-border text-text placeholder:text-text-muted/70 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all text-sm resize-y min-h-[140px]"
                placeholder={t('contact.form.messagePlaceholder')}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-medium hover:bg-[var(--color-accent-hover)] transition-colors duration-200 shadow-sm"
              >
                <Send size={16} />
                {status.type === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
              </button>
              <p className="text-xs text-text-muted leading-relaxed" aria-live="polite">
                {status.message || t('contact.form.note')}
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
