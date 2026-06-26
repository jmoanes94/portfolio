import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import type { ExperienceItem } from '../../data/portfolio'

interface TimelineItemProps {
  item: ExperienceItem
  index: number
}

export function TimelineItem({ item, index }: TimelineItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group relative overflow-hidden p-6 md:p-7"
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-6 bottom-6 w-0.5 rounded-full bg-gradient-to-b from-cyan-400/60 via-cyan-400/20 to-transparent transition-all duration-300 group-hover:from-cyan-400 group-hover:via-cyan-400/40"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-4 pl-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="font-mono text-sm text-cyan-400/40 transition-colors group-hover:text-cyan-400/70">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-lg font-bold text-white md:text-xl">{item.position}</h3>
            <p className="mt-1 font-mono text-xs tracking-[0.08em] text-cyan-400">{item.company}</p>
          </div>
        </div>
        <span className="w-fit rounded-md border border-white/[0.06] bg-white/[0.03] px-3 py-1 font-mono text-xs tracking-[0.08em] text-[#737373] sm:mt-1">
          {item.duration}
        </span>
      </div>

      <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5 pl-4">
        {item.achievements.map((achievement) => (
          <li key={achievement} className="flex gap-3 text-sm leading-relaxed text-[#a3a3a3]">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
            {achievement}
          </li>
        ))}
      </ul>

      {item.liveUrl && (
        <a
          href={item.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 pl-4 font-mono text-xs uppercase tracking-[0.1em] text-[#737373] transition-colors hover:text-cyan-400"
        >
          <FiExternalLink size={14} aria-hidden="true" />
          View Live Demo
        </a>
      )}
    </motion.article>
  )
}
