// Server Component
import { skillCategories } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import SkillTag from '@/components/ui/SkillTag'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Habilidades técnicas"
      className="py-20 px-4 md:px-6 lg:px-8 bg-charcoal-950/50"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Habilidades</SectionHeading>

        <AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="font-mono text-cyan-accent text-sm uppercase tracking-widest mb-4 font-semibold">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
