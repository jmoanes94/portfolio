import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiImage } from 'react-icons/fi'
import type { Project } from '../../data/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-glow group flex flex-col p-5"
    >
      {/* Card header — code icon + repo / live links */}
      <div className="relative z-10 mb-4 flex items-center justify-between">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-500/10"
          aria-hidden="true"
        >
          <span className="font-mono text-sm font-medium text-cyan-400">&lt;/&gt;</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#737373] transition-all hover:bg-white/[0.06] hover:text-white"
          >
            <FiGithub size={15} aria-hidden="true" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#737373] transition-all hover:bg-white/[0.06] hover:text-white"
          >
            <FiExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Project preview image with hover zoom */}
      <div className="relative z-10 mb-5 aspect-[4/3] overflow-hidden rounded-xl bg-[#161616]">
        {imageError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <FiImage className="text-2xl text-[#737373]/60" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#737373]">
              {project.title}
            </span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      {/* Title + type */}
      <h3 className="relative z-10 text-xl font-bold tracking-[-0.02em] text-white">{project.title}</h3>
      <p className="relative z-10 mt-1 font-mono text-xs tracking-[0.1em] text-cyan-400">{project.type}</p>

      {/* Description */}
      <p className="relative z-10 mt-3 flex-1 text-sm leading-relaxed text-[#737373]">
        {project.description}
      </p>

      {/* Tech stack tags */}
      <div className="relative z-10 mt-5 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span key={tech} className="tech-tag">
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  )
}
