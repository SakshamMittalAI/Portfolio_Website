import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { personal, socials } from '../data/content'

/* ─── TYPEWRITER ─── */
function Typewriter({ words }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index]
    const speed = deleting ? 40 : 80

    if (!deleting && text === word) {
      const pause = setTimeout(() => setDeleting(true), 1800)
      return () => clearTimeout(pause)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % words.length)
      return
    }

    const timer = setTimeout(() => {
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, speed)
    return () => clearTimeout(timer)
  }, [text, deleting, index, words])

  return (
    <span className="text-accent font-heading text-xl md:text-2xl font-medium">
      {text}
      <span className="typewriter-cursor text-accent">|</span>
    </span>
  )
}

/* ─── NEURAL NETWORK SVG ─── */
function NeuralNetwork() {
  const nodes = [
    { cx: 120, cy: 80, delay: 0 },
    { cx: 200, cy: 50, delay: 0.4 },
    { cx: 280, cy: 90, delay: 0.8 },
    { cx: 80, cy: 180, delay: 1.2 },
    { cx: 160, cy: 170, delay: 0.6 },
    { cx: 250, cy: 180, delay: 1.0 },
    { cx: 320, cy: 160, delay: 0.3 },
    { cx: 140, cy: 260, delay: 0.9 },
    { cx: 230, cy: 270, delay: 1.4 },
    { cx: 300, cy: 250, delay: 0.5 },
  ]

  const edges = [
    [0, 1], [0, 4], [1, 2], [1, 5], [2, 6],
    [3, 4], [4, 5], [5, 6], [3, 7], [4, 7],
    [4, 8], [5, 8], [5, 9], [6, 9], [7, 8], [8, 9],
  ]

  return (
    <div className="relative w-full max-w-[400px] aspect-square mx-auto">
      {/* Green glow behind */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(57,255,20,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <svg
        viewBox="0 0 400 340"
        className="w-full h-full neural-network-wrapper relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Edges */}
        {edges.map(([a, b], i) => (
          <line
            key={`edge-${i}`}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="rgba(57,255,20,0.25)"
            strokeWidth="1.5"
            className="neural-line"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
        {/* Nodes */}
        {nodes.map((node, i) => (
          <g key={`node-${i}`}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="8"
              fill="#39ff14"
              opacity="0.7"
              className="neural-node"
              style={{ animationDelay: `${node.delay}s`, transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="14"
              fill="none"
              stroke="rgba(57,255,20,0.2)"
              strokeWidth="1"
              className="neural-node"
              style={{ animationDelay: `${node.delay + 0.2}s`, transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ─── HERO SECTION ─── */
export default function Hero() {
  const [showChevron, setShowChevron] = useState(true)

  useEffect(() => {
    const onScroll = () => setShowChevron(window.scrollY < 100)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nameWords = personal.name.split(' ')

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
    >
      {/* Radial green glow behind hero */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(57,255,20,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-5 gap-12 items-center pt-20 pb-16">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card inline-flex items-center gap-2 px-4 py-2 w-fit text-sm text-text-muted"
          >
            <span className="w-2 h-2 rounded-full bg-accent blink-dot" />
            Available for Opportunities ✦
          </motion.div>

          {/* Name */}
          <h1 className="font-heading font-bold leading-tight" style={{ fontSize: 'clamp(52px, 8vw, 88px)', fontFamily: 'var(--font-heading)' }}>
            {nameWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Typewriter words={personal.roles} />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-text-muted text-base md:text-lg max-w-xl"
          >
            {personal.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-6 py-3 rounded-2xl font-medium text-sm bg-accent text-background hover:shadow-[0_0_24px_rgba(57,255,20,0.4)] transition-all duration-300"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-6 py-3 rounded-2xl font-medium text-sm border border-accent text-accent hover:bg-accent/10 transition-all duration-300"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex gap-5 mt-2"
          >
            {[
              { Icon: FaGithub, href: socials.github },
              { Icon: FaLinkedin, href: socials.linkedin },
              { Icon: FaXTwitter, href: socials.twitter },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors duration-300"
              >
                <Icon size={22} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Neural Network */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-2 hidden lg:flex items-center justify-center"
        >
          <NeuralNetwork />
        </motion.div>
      </div>

      {/* Scroll chevron */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showChevron ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-accent bounce-chevron" size={28} />
      </motion.div>
    </section>
  )
}
