// Server Component
import { personalInfo } from '@/lib/data'
import { SOCIAL_LINKS } from '@/lib/constants'
import SectionHeading from '@/components/ui/SectionHeading'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Contact() {
  const contactItems = [
    {
      icon: '✉️',
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: '🔗',
      label: 'LinkedIn',
      value: 'oscar-gabriel-uribe-duran',
      href: SOCIAL_LINKS.linkedin,
      external: true,
    },
    {
      icon: '📍',
      label: 'Ubicación',
      value: personalInfo.location,
      href: undefined,
    },
  ]

  return (
    <section
      id="contact"
      aria-label="Contacto"
      className="py-10 px-4 md:px-8"
      style={{ background: '#008080' }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Contacto</SectionHeading>

        <AnimateOnScroll>
          {/* Classic dialog box */}
          <div
            className="max-w-xl"
            style={{
              background: '#c0c0c0',
              border: '2px solid',
              borderColor: '#ffffff #808080 #808080 #ffffff',
              boxShadow: '2px 2px 0 #404040, inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080',
            }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-2 px-2 py-1"
              style={{ background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)' }}
            >
              <span aria-hidden="true">📧</span>
              <span className="text-white text-xs font-bold">Nuevo mensaje — Contacto</span>
            </div>

            {/* Dialog body */}
            <div className="p-4">
              {/* Prompt text */}
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl" aria-hidden="true">💬</span>
                <p className="text-[11px] text-black leading-relaxed">
                  ¿Tienes un proyecto en mente? Completa los campos y me pondré en contacto contigo lo antes posible.
                </p>
              </div>

              {/* Divider */}
              <div
                className="mb-4"
                style={{ borderTop: '1px solid #808080', borderBottom: '1px solid #ffffff' }}
                aria-hidden="true"
              />

              {/* Contact fields table */}
              <div className="space-y-3 mb-4">
                {contactItems.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="text-sm w-5 text-center shrink-0" aria-hidden="true">{item.icon}</span>
                    <label className="text-[11px] font-bold text-black w-20 shrink-0">{item.label}:</label>
                    <div
                      className="flex-1 px-2 py-0.5"
                      style={{
                        background: '#ffffff',
                        border: '2px solid',
                        borderColor: '#808080 #ffffff #ffffff #808080',
                        boxShadow: 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf',
                      }}
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="text-[11px] text-[#0000ee] hover:text-[#000080]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-[11px] text-black">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div
                className="mb-4"
                style={{ borderTop: '1px solid #808080', borderBottom: '1px solid #ffffff' }}
                aria-hidden="true"
              />

              {/* Action buttons */}
              <div className="flex justify-end gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="px-6 py-1.5 text-[11px] font-bold text-black no-underline"
                  style={{
                    background: '#c0c0c0',
                    border: '2px solid',
                    borderColor: '#ffffff #808080 #808080 #ffffff',
                    boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                    outline: '1px solid #000000',
                    outlineOffset: '-3px',
                  }}
                >
                  Enviar
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-1.5 text-[11px] font-bold text-black no-underline"
                  style={{
                    background: '#c0c0c0',
                    border: '2px solid',
                    borderColor: '#ffffff #808080 #808080 #ffffff',
                    boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                  }}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
