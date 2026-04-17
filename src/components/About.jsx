import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { personal } from '../data/content'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [imgError, setImgError] = useState(false)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section id="about" className="py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start"
        >
          {/* LEFT COLUMN */}
          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col items-center gap-8">
            {/* Avatar */}
            <div className="relative">
              {/* Dashed rotating ring */}
              <div
                className="absolute -inset-3 rounded-full avatar-ring"
                style={{
                  border: '2px dashed #39ff14',
                }}
              />
              <div
                className="w-[200px] h-[200px] rounded-full overflow-hidden relative"
                style={{
                  filter: 'drop-shadow(0 0 16px rgba(57,255,20,0.3))',
                }}
              >
                {!imgError ? (
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center text-4xl font-bold font-heading text-background"
                    style={{
                      background: 'linear-gradient(135deg, #39ff14, #8b5cf6)',
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    SM
                  </div>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
              {[
                { label: 'Projects Built', value: personal.stats.projectsBuilt },
                { label: 'GitHub Repos', value: personal.stats.githubRepos },
                { label: 'Open to Work', value: personal.stats.openToWork ? 'Yes ✦' : 'No' },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-4 text-center">
                  <div className={`text-lg font-bold font-heading ${i === 2 && personal.stats.openToWork ? 'text-accent' : 'text-text-primary'}`} style={{ fontFamily: 'var(--font-heading)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col gap-6">
            <span className="text-accent text-sm font-mono tracking-widest uppercase">// About Me</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
              Who I Am
            </h2>

            {personal.bio.map((para, i) => (
              <p key={i} className="text-text-muted leading-relaxed text-base md:text-lg">
                {para}
              </p>
            ))}

            {/* Interest tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {personal.interests.map((tag) => (
                <span
                  key={tag}
                  className="glass-card px-3 py-1.5 text-xs text-accent font-medium"
                  style={{ border: '1px solid rgba(57,255,20,0.2)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
