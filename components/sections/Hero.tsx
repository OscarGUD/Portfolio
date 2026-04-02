// Server Component — no "use client"
import { personalInfo } from '@/lib/data'
import { TYPEWRITER_PHRASES } from '@/lib/constants'
import TypewriterEffect from '@/components/ui/TypewriterEffect'
import SocialLinks from '@/components/ui/SocialLinks'

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introducción"
      className="min-h-screen flex flex-col items-center justify-center px-4 md:px-6 lg:px-8 py-20 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-cyan-glow rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-cobalt/10 rounded-full blur-3xl opacity-20" />
      </div>

      <div className="max-w-4xl w-full mx-auto text-center relative z-10">
        {/* Code aesthetic decorators */}
        <p className="text-text-muted font-mono text-sm mb-4 opacity-0 animate-fade-in-up stagger-1" aria-hidden="true">
          {'// Full Stack Developer'}
        </p>

        {/* Name */}
        <h1 className="font-mono text-4xl sm:text-5xl lg:text-7xl font-bold text-text-primary mb-4 leading-tight opacity-0 animate-fade-in-up stagger-2">
          {personalInfo.name}
        </h1>

        {/* Typewriter */}
        <div className="text-2xl sm:text-3xl lg:text-4xl font-mono mb-6 h-10 flex items-center justify-center opacity-0 animate-fade-in-up stagger-3">
          <TypewriterEffect phrases={TYPEWRITER_PHRASES} />
        </div>

        {/* Code decorator */}
        <p className="text-text-muted font-mono text-sm mb-6" aria-hidden="true">
          {'<tagline>'}
        </p>

        {/* Tagline */}
        <p className="text-text-secondary text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed opacity-0 animate-fade-in-up stagger-4">
          {personalInfo.tagline}
        </p>

        <p className="text-text-muted font-mono text-sm mb-10" aria-hidden="true">
          {'</tagline>'}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 opacity-0 animate-fade-in-up stagger-5">
          <a
            href="#projects"
            className="px-8 py-3 bg-cyan-accent text-charcoal-900 font-semibold rounded-lg hover:bg-cyan-accent/90 hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 font-mono"
          >
            Ver mis proyectos
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-cyan-accent/50 text-cyan-accent font-semibold rounded-lg hover:border-cyan-accent hover:bg-cyan-accent/5 transition-all duration-300 font-mono"
          >
            Contactar
          </a>
        </div>

        {/* Social links */}
        <div className="flex justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
