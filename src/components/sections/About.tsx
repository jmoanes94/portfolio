import { motion } from 'framer-motion'
import { SectionHeader } from '../ui/SectionHeader'
import { aboutHighlights, aboutSummary } from '../../data/portfolio'

export function About() {
  return (
    <section
      id="about"
      className="section-divider section-glow relative py-20 md:py-28"
      aria-labelledby="about-heading"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          id="about-heading"
          label="001 // ABOUT"
          title="About Me"
          statusTop="// PROFILE LOADED"
          statusBottom="STATUS: ACTIVE"
        />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {aboutSummary.map((paragraph, index) => (
              <p key={index} className="prose-body">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {aboutHighlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card group p-5"
              >
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-cyan-400">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium text-white md:text-base">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
