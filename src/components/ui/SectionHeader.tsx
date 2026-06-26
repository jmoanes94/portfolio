import { motion } from 'framer-motion'

interface SectionHeaderProps {
  id?: string
  label: string
  title: string
  statusTop?: string
  statusBottom?: string
  className?: string
}

export function SectionHeader({
  id,
  label,
  title,
  statusTop,
  statusBottom,
  className = 'mb-14',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div>
        <p className="font-mono text-xs tracking-[0.12em] text-cyan-400">{label}</p>
        <div className="section-accent mt-4" aria-hidden="true" />
        <h2
          id={id}
          className="mt-4 text-4xl font-bold uppercase tracking-[-0.03em] text-white md:text-5xl lg:text-[3.5rem]"
        >
          {title}
        </h2>
      </div>
      {(statusTop || statusBottom) && (
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 font-mono text-xs leading-relaxed tracking-[0.08em] text-[#737373] md:text-right">
          {statusTop && <p className="text-cyan-400/70">{statusTop}</p>}
          {statusBottom && <p className={statusTop ? 'mt-1' : ''}>{statusBottom}</p>}
        </div>
      )}
    </motion.div>
  )
}
