import { ProjectCard } from '../ui/ProjectCard'
import { SectionHeader } from '../ui/SectionHeader'
import { projects } from '../../data/portfolio'

export function Projects() {
  return (
    <section
      id="projects"
      className="section-divider section-glow relative py-20 md:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          id="projects-heading"
          label="002 // WORK"
          title="Projects"
          statusTop="// LATEST DEPLOYMENTS"
          statusBottom="STATUS: OPTIMAL"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
