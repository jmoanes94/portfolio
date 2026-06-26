import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'
import { FaFacebookF, FaGithub, FaInstagram } from 'react-icons/fa'
import { contactInfo, siteConfig, socialLinks, type SocialLink } from '../../data/portfolio'

const socialIcons = {
  github: FaGithub,
  facebook: FaFacebookF,
  instagram: FaInstagram,
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="section-divider relative">
      {/* Gradient top border accent */}
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="group inline-flex items-center gap-2 transition-opacity hover:opacity-80">
              <span
                className="h-2 w-2 shrink-0 bg-cyan-400 transition-shadow group-hover:shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                aria-hidden="true"
              />
              <span className="font-mono text-sm font-semibold text-white">
                {siteConfig.logoName}
                <span className="text-white/60">{siteConfig.logoSuffix}</span>
              </span>
            </a>
            <p className="mt-2 font-mono text-xs text-[#737373]">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link: SocialLink) => {
              const Icon = socialIcons[link.icon]
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] text-[#737373] transition-all duration-200 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-400"
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-[#737373] md:justify-start">
          <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-cyan-400">
            {contactInfo.email}
          </a>
          <span aria-hidden="true" className="text-white/15">
            |
          </span>
          <span>{contactInfo.location}</span>
          <span aria-hidden="true" className="text-white/15">
            |
          </span>
          <span>{siteConfig.version}</span>
        </div>
      </div>

      <BackToTop />
    </footer>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0d0d0d]/90 text-white shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all hover:border-cyan-500/40 hover:text-cyan-400 hover:shadow-[0_4px_24px_rgba(34,211,238,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/40"
        >
          <FiArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
