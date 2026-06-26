import { motion } from 'framer-motion'
import { FiArrowDown, FiArrowRight } from 'react-icons/fi'
import { FaFacebookF, FaGithub, FaInstagram } from 'react-icons/fa'
import { siteConfig, socialLinks, type SocialLink } from '../../data/portfolio'

function SocialIcon({ link }: { link: SocialLink }) {
  const iconProps = { size: 16, 'aria-hidden': true as const }

  const icons = {
    github: <FaGithub {...iconProps} />,
    facebook: <FaFacebookF {...iconProps} />,
    instagram: <FaInstagram {...iconProps} />,
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-[#a3a3a3] transition-all duration-200 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-400"
    >
      {icons[link.icon]}
    </a>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Local hero glow — layered on top of global ambient bg */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 -top-20 h-[600px] w-[600px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
        <div className="absolute right-[5%] top-[30%] h-[400px] w-[400px] rounded-full bg-purple-500/[0.05] blur-[100px]" />
        <div className="absolute left-[10%] top-[20%] h-[500px] w-[500px] rounded-full border border-white/[0.03]" />
        <div className="absolute left-[5%] top-[15%] h-[600px] w-[600px] rounded-full border border-white/[0.02]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-28 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-6 flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] text-cyan-400">
            <span className="status-dot" aria-hidden="true" />
            {siteConfig.heroStatus}
          </p>

          <h1
            id="hero-heading"
            className="hero-name-gradient text-[clamp(2.75rem,7vw,5.5rem)] font-bold uppercase leading-[0.95]"
          >
            {siteConfig.name}
          </h1>

          <p className="mt-4 font-mono text-xs uppercase tracking-[0.1em] text-[#737373]">
            {siteConfig.title}
          </p>

          <p className="prose-body mt-8 max-w-lg">
            I&apos;m a{' '}
            <span className="font-medium text-cyan-400">flexible and resourceful</span> person who
            loves{' '}
            <span className="font-medium text-[#a78bfa]">exploring new challenges</span> and learning
            along the way. I&apos;m always striving to improve and give my best in everything I do.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              <span className="relative z-10 flex items-center gap-2">
                View Projects
                <FiArrowDown size={14} aria-hidden="true" />
              </span>
            </a>
            <a href="#contact" className="btn-secondary">
              <span className="flex items-center gap-2">
                Get In Touch
                <FiArrowRight size={14} aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#525252]">
              Connect
            </span>
            <div className="h-px flex-1 max-w-[40px] bg-white/[0.08]" aria-hidden="true" />
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <SocialIcon key={link.label} link={link} />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end"
        >
          <div className="relative aspect-[4/5] w-full max-w-sm lg:max-w-md">
            {/* Corner accent marks */}
            <div className="absolute -left-2 -top-2 h-6 w-6 border-l-2 border-t-2 border-cyan-400/50" aria-hidden="true" />
            <div className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-cyan-400/50" aria-hidden="true" />

            <div
              className="absolute -inset-px rounded-sm bg-gradient-to-br from-cyan-500/30 via-transparent to-purple-500/20"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden border border-white/[0.1] bg-[#0d0d0d] shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <img
                src={siteConfig.profileImage}
                alt={`${siteConfig.name} portrait`}
                className="h-full w-full object-cover object-top"
                width={480}
                height={600}
              />
              {/* Bottom fade overlay */}
              <div
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0d0d0d] to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
