import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { socials } from '../data/content'

export default function Footer() {
  return (
    <footer className="py-10 border-t" style={{ borderColor: 'rgba(57,255,20,0.2)' }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-5">
        <p className="text-text-muted text-sm text-center">
          Designed & Built by Saksham Mittal · 2025
        </p>
        <div className="flex gap-5">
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
              <Icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-text-muted/60 text-xs">
          Made with React + Framer Motion ☕
        </p>
      </div>
    </footer>
  )
}
