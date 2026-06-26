import { SkillColumn } from '../ui/SkillColumn'
import { SectionHeader } from '../ui/SectionHeader'
import { skillCategories } from '../../data/portfolio'

export function Skills() {
  return (
    <section
      id="skills"
      className="section-divider section-glow relative py-20 md:py-28"
      aria-labelledby="skills-heading"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          id="skills-heading"
          label="003 // CAPABILITIES"
          title="Technical Skills"
          statusTop="// STACK INITIALIZED"
          statusBottom="STATUS: READY"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skillCategories.map((category, index) => (
            <SkillColumn key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
