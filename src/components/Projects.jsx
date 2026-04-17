import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { FaGithub } from 'react-icons/fa6'
import { ExternalLink } from 'lucide-react'
import { projects } from '../data/content'

const categories = ['All', 'AI/ML', 'Web', 'Tools']

const statusColors = {
  Live: 'bg-accent/20 text-accent border-accent/30',
  WIP: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Open Source': 'bg-violet/20 text-violet border-violet/30',
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">// Projects</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary mt-3 mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            What I've Built
          </h2>

          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-accent text-background'
                    : 'glass-card text-text-muted hover:text-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Card grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card p-6 flex flex-col gap-4 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_0_20px_rgba(57,255,20,0.35)] transition-all duration-500 group"
                >
                  {/* Top: name + status */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-text-primary font-heading" style={{ fontFamily: 'var(--font-heading)' }}>
                      {project.name}
                    </h3>
                    <span className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[project.status] || ''}`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-text-muted text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-xl text-xs text-accent/80 font-medium"
                        style={{ border: '1px solid rgba(57,255,20,0.25)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom links */}
                  <div className="flex gap-4 pt-2 border-t border-border">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors duration-300"
                    >
                      <FaGithub size={16} /> Code
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors duration-300"
                      >
                        <ExternalLink size={16} /> Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
