import { useRef, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, ExternalLink, Copy, Download } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { contact, personal } from '../data/content'
import Toast from './Toast'

const rows = [
  {
    icon: Mail,
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    copyable: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, '')}`,
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: contact.github,
    href: `https://${contact.github}`,
    external: true,
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: contact.linkedin,
    href: `https://${contact.linkedin}`,
    external: true,
  },
  {
    icon: FaXTwitter,
    label: 'X / Twitter',
    value: contact.twitter,
    href: `https://${contact.twitter}`,
    external: true,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [toast, setToast] = useState(null)

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setToast('📋 Email copied!')
    } catch {
      setToast('⚠️ Could not copy')
    }
  }, [])

  return (
    <section id="contact" className="py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">// Contact</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary mt-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Let's Connect
          </h2>
          <p className="text-text-muted mt-4 max-w-lg mx-auto">
            Always open to interesting conversations, collabs, and new opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card w-full max-w-[600px] p-6 md:p-8 flex flex-col gap-1"
        >
          {rows.map((row, i) => {
            const Icon = row.icon
            return (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 py-3.5 px-3 rounded-xl -mx-3 group hover:bg-accent/5 transition-all duration-300"
                >
                  <Icon size={18} className="text-accent shrink-0" />
                  <span className="text-text-muted text-sm w-20 shrink-0">{row.label}</span>
                  <span className="text-text-primary text-sm group-hover:text-accent transition-colors duration-300 flex-1 truncate">
                    {row.value}
                  </span>
                  {/* Dotted separator visual effect */}
                  <div className="flex-1 border-b border-dotted border-border hidden sm:block" />
                  {row.copyable ? (
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); copyEmail() }}
                      className="text-text-muted hover:text-accent transition-colors duration-300 shrink-0"
                      aria-label="Copy email"
                    >
                      <Copy size={16} />
                    </button>
                  ) : row.external ? (
                    <ExternalLink size={16} className="text-text-muted group-hover:text-accent transition-colors duration-300 shrink-0" />
                  ) : null}
                </a>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Resume button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-accent text-accent text-sm font-medium hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(57,255,20,0.25)] transition-all duration-300"
          >
            <Download size={16} />
            Download Resume →
          </a>
        </motion.div>
      </div>

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </section>
  )
}
