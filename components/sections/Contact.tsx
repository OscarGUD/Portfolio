// Server Component
import { personalInfo } from '@/lib/data'
import { SOCIAL_LINKS } from '@/lib/constants'
import SectionHeading from '@/components/ui/SectionHeading'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Contact() {
  const contactItems = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      ),
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      label: 'LinkedIn',
      value: 'oscar-gabriel-uribe-duran',
      href: SOCIAL_LINKS.linkedin,
      external: true,
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Ubicación',
      value: personalInfo.location,
      href: undefined,
    },
  ]

  return (
    <section
      id="contact"
      aria-label="Contacto"
      className="py-20 px-4 md:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Contacto</SectionHeading>

        <AnimateOnScroll>
        <div className="max-w-2xl">
          <p className="text-text-secondary text-xl mb-10">
            ¿Tienes un proyecto en mente? <span className="text-cyan-accent font-semibold">Hablemos.</span>
          </p>

          <div className="space-y-4">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="text-cyan-accent shrink-0" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <p className="text-text-muted text-xs font-mono uppercase tracking-wider mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-text-primary hover:text-cyan-accent transition-colors duration-200"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-text-primary">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
