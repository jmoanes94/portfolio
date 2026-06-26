import { motion } from 'framer-motion'
import type { SkillCategory } from '../../data/portfolio'

interface SkillColumnProps {
  category: SkillCategory
  index: number
}

export function SkillColumn({ category, index }: SkillColumnProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="card group p-5"
    >
      {/* Category heading — cyan square bullet + uppercase label */}
      <h3 className="mb-5 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide text-white">
        <span
          className="h-2 w-2 shrink-0 bg-cyan-400 transition-shadow group-hover:shadow-[0_0_8px_rgba(34,211,238,0.6)]"
          aria-hidden="true"
        />
        {category.title}
      </h3>

      <ul className="space-y-2.5">
        {category.skills.map((skill, skillIndex) => (
          <li
            key={skill}
            className="flex items-baseline gap-3 rounded-md px-1 py-0.5 transition-colors group-hover:text-white/90"
          >
            <span className="w-6 shrink-0 font-mono text-xs text-cyan-400/50">
              {String(skillIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-sm text-[#a3a3a3]">{skill}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
