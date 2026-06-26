import { TimelineItem } from '../ui/TimelineItem'
import { SectionHeader } from '../ui/SectionHeader'
import { experience } from '../../data/portfolio'

export function Experience() {
  return (
    <section
      id="experience"
      className="section-divider section-glow relative py-20 md:py-28"
      aria-labelledby="experience-heading"
    >
      <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
        <SectionHeader
          id="experience-heading"
          label="004 // EXPERIENCE"
          title="Experience"
          statusTop="// CAREER LOG"
          statusBottom="STATUS: GROWING"
        />

        <div className="space-y-5">
          {experience.map((item, index) => (
            <TimelineItem
              key={`${item.company}-${item.position}`}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
