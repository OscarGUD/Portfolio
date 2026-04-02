// Server Component
import { projectItems } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import ProjectCard from '@/components/ui/ProjectCard'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Projects() {
  return (
    <section
      id="projects"
      aria-label="Proyectos y portfolio"
      className="py-10 px-4 md:px-8"
      style={{ background: '#008080' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Proyectos</SectionHeading>

        <AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projectItems.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
