import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { navLinks, siteConfig } from '../../data/portfolio'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const sections = navLinks.map((link) => link.href.replace('#', ''))
      const scrollPosition = window.scrollY + 120

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleNavClick = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-black/70 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10"
        aria-label="Main navigation"
      >
        <a href="#home" className="group flex items-center gap-2.5 transition-opacity hover:opacity-80">
          <span
            className="h-2.5 w-2.5 shrink-0 bg-cyan-400 transition-shadow group-hover:shadow-[0_0_12px_rgba(34,211,238,0.7)]"
            aria-hidden="true"
          />
          <span className="font-mono text-sm font-semibold tracking-wide text-white">
            {siteConfig.logoName}
            <span className="text-white/60">{siteConfig.logoSuffix}</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeSection === id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-200 ${
                      isActive
                        ? 'bg-white/[0.06] text-white'
                        : 'text-[#a3a3a3] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute bottom-1 left-1/2 h-px w-4 -translate-x-1/2 bg-cyan-400"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <a href="#contact" className="btn-primary !px-4 !py-2">
            <span className="relative z-10">Hire Me</span>
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/[0.08] p-2 text-[#a3a3a3] transition-colors hover:border-white/15 hover:text-white lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/[0.06] bg-black/90 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {navLinks.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className={`block rounded-lg border-l-2 py-3 pl-4 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                        isActive
                          ? 'border-cyan-400 bg-white/[0.04] text-white'
                          : 'border-transparent text-[#a3a3a3] hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
              <li className="mt-3 border-t border-white/[0.06] pt-4">
                <a href="#contact" onClick={handleNavClick} className="btn-primary w-full">
                  <span className="relative z-10">Hire Me</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
