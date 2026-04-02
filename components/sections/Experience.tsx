// Server Component
import { experienceItems } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import ExperienceCard from '@/components/ui/ExperienceCard'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experiencia profesional"
      className="py-20 px-4 md:px-6 lg:px-8 bg-charcoal-950/50"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Experiencia</SectionHeading>

        {/* Timeline */}
        <AnimateOnScroll>
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-1.5 top-0 bottom-0 w-px bg-charcoal-600"
            aria-hidden="true"
          />
          <div className="space-y-8">
            {experienceItems.map((entry, index) => (
              <ExperienceCard key={index} entry={entry} />
            ))}
          </div>
        </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
