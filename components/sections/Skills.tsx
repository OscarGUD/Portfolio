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
      className="py-10 px-4 md:px-8"
      style={{ background: '#d4d0c8' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Habilidades</SectionHeading>

        <AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: '2px 2px 0 #404040, inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080',
                }}
              >
                {/* GroupBox label title bar */}
                <div
                  className="flex items-center gap-2 px-2 py-1"
                  style={{ background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)' }}
                >
                  <span aria-hidden="true">⚙️</span>
                  <span className="text-white text-xs font-bold">{category.title}</span>
                </div>
                {/* Skills */}
                <div className="p-3">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <SkillTag key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
