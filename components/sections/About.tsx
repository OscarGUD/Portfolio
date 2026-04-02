// Server Component
import { personalInfo } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function About() {
  return (
    <section
      id="about"
      aria-label="Sobre mí"
      className="py-20 px-4 md:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Sobre mí</SectionHeading>

        <AnimateOnScroll>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <div className="space-y-4">
            <p className="text-text-secondary text-lg leading-relaxed">
              {personalInfo.bio}
            </p>

            {/* Location + Remote badge */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="flex items-center gap-2 text-text-muted text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {personalInfo.location}
              </span>

              {personalInfo.availableRemote && (
                <span className="inline-flex items-center gap-1.5 border border-cyan-accent/30 text-cyan-accent text-xs font-mono px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse" aria-hidden="true" />
                  Disponible para trabajo remoto
                </span>
              )}
            </div>
          </div>

          {/* Code block aesthetic */}
          <div className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 font-mono text-sm" aria-hidden="true">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-2 text-text-muted text-xs">about.ts</span>
            </div>
            <div className="space-y-1 text-text-secondary">
              <p><span className="text-cobalt">const</span> <span className="text-cyan-accent">developer</span> = {'{'}</p>
              <p className="pl-4"><span className="text-text-muted">name:</span> <span className="text-green-400">&quot;Oscar Uribe&quot;</span>,</p>
              <p className="pl-4"><span className="text-text-muted">experience:</span> <span className="text-orange-400">3</span>,</p>
              <p className="pl-4"><span className="text-text-muted">remote:</span> <span className="text-cobalt">true</span>,</p>
              <p className="pl-4"><span className="text-text-muted">location:</span> <span className="text-green-400">&quot;Jalisco, MX&quot;</span>,</p>
              <p className="pl-4"><span className="text-text-muted">learning:</span> <span className="text-cobalt">always</span>,</p>
              <p>{'}'}</p>
            </div>
          </div>
        </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
