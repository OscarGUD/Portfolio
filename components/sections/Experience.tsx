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
      className="py-10 px-4 md:px-8"
      style={{ background: '#d4d0c8' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Experiencia</SectionHeading>

        <AnimateOnScroll>
          <div className="space-y-5">
            {experienceItems.map((entry, index) => (
              <ExperienceCard key={index} entry={entry} />
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
