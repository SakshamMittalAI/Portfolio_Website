import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Brain, Wrench, Layers } from 'lucide-react'
import { skills } from '../data/content'

const categoryIcons = {
  'Languages': Code2,
  'Frameworks': Layers,
  'AI / ML': Brain,
  'Tools & DevOps': Wrench,
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const categories = Object.entries(skills)

  return (
    <section id="skills" className="py-24 md:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-accent text-sm font-mono tracking-widest uppercase">// Skills</span>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary mt-3 mb-10" style={{ fontFamily: 'var(--font-heading)' }}>
            Tech Arsenal
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map(([category, items], i) => {
              const Icon = categoryIcons[category] || Code2
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: i * 0.12,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="glass-card glass-card-hover p-6 flex flex-col gap-4 transition-all duration-500"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-text-primary" style={{ fontFamily: 'var(--font-heading)' }}>
                      {category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="glass-card px-3 py-1.5 text-xs text-accent font-medium"
                        style={{ border: '1px solid rgba(57,255,20,0.2)' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
