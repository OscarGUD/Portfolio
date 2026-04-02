// Server Component — no "use client"
import { personalInfo } from '@/lib/data'
import SocialLinks from '@/components/ui/SocialLinks'

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introducción"
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: '#008080' }}
    >
      {/* Desktop icon grid above the window */}
      <div className="w-full max-w-3xl flex gap-6 mb-4 px-2" aria-hidden="true">
        {[
          { label: 'Mi PC', icon: '🖥' },
          { label: 'Mis Doc.', icon: '📁' },
          { label: 'Internet', icon: '🌐' },
          { label: 'Papelera', icon: '🗑' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1 cursor-default select-none w-14">
            <span className="text-2xl leading-none">{item.icon}</span>
            <span
              className="text-center text-white text-[10px] leading-tight px-0.5"
              style={{ textShadow: '1px 1px 2px #000' }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Main window: the portfolio "application" */}
      <div
        className="w-full max-w-3xl"
        style={{
          background: '#c0c0c0',
          border: '2px solid',
          borderColor: '#ffffff #808080 #808080 #ffffff',
          boxShadow: '2px 2px 0 #404040, inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #808080',
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center justify-between px-2 py-1"
          style={{
            background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)',
          }}
        >
          <div className="flex items-center gap-2">
            {/* App icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
              <rect x="1" y="1" width="6" height="6" fill="#ff4040" />
              <rect x="9" y="1" width="6" height="6" fill="#40ff40" />
              <rect x="1" y="9" width="6" height="6" fill="#4040ff" />
              <rect x="9" y="9" width="6" height="6" fill="#ffff40" />
            </svg>
            <span className="text-white text-xs font-bold">
              Oscar Gabriel Uribe — Portfolio v1.0 — Full Stack Developer
            </span>
          </div>
          {/* Window controls */}
          <div className="flex items-center gap-1" aria-hidden="true">
            {['_', '□', '✕'].map((btn, i) => (
              <button
                key={i}
                className="w-5 h-5 flex items-center justify-center text-black text-[10px] font-bold leading-none cursor-default"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
                tabIndex={-1}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* Menu bar */}
        <div
          className="flex items-center gap-0 px-1 h-6 text-[11px]"
          style={{ borderBottom: '1px solid #808080', background: '#c0c0c0' }}
        >
          {['Archivo', 'Editar', 'Ver', 'Favoritos', 'Ayuda'].map((item) => (
            <span
              key={item}
              className="px-2 h-full flex items-center cursor-default hover:bg-[#000080] hover:text-white"
            >
              <span className="underline">{item[0]}</span>
              {item.slice(1)}
            </span>
          ))}
        </div>

        {/* Address bar */}
        <div
          className="flex items-center gap-2 px-2 py-1 text-[11px]"
          style={{ borderBottom: '1px solid #808080', background: '#c0c0c0' }}
        >
          <span className="font-bold text-[11px]">Dirección</span>
          <div
            className="flex-1 px-1 py-0.5 text-[11px] text-black"
            style={{
              background: '#ffffff',
              border: '2px solid',
              borderColor: '#808080 #ffffff #ffffff #808080',
              boxShadow: 'inset 1px 1px 0 #404040',
            }}
          >
            C:\Users\Oscar\Portfolio\index.html
          </div>
          <button
            className="px-2 py-0.5 text-[11px] font-bold"
            style={{
              background: '#c0c0c0',
              border: '2px solid',
              borderColor: '#ffffff #808080 #808080 #ffffff',
              boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
            }}
          >
            Ir
          </button>
        </div>

        {/* Window body */}
        <div className="p-5" style={{ background: '#c0c0c0' }}>
          {/* Inner sunken content area */}
          <div
            className="p-5"
            style={{
              background: '#ffffff',
              border: '2px solid',
              borderColor: '#808080 #ffffff #ffffff #808080',
              boxShadow: 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf',
            }}
          >
            {/* Profile row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-5">
              {/* Avatar placeholder */}
              <div
                className="w-20 h-20 shrink-0 flex items-center justify-center text-4xl"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#808080 #ffffff #ffffff #808080',
                  boxShadow: 'inset 1px 1px 0 #404040',
                }}
                aria-hidden="true"
              >
                👤
              </div>
              <div>
                <h1 className="text-xl font-bold text-black mb-0.5" style={{ fontFamily: 'Tahoma, Verdana, sans-serif' }}>
                  {personalInfo.name}
                </h1>
                <p className="text-xs text-[#000080] font-bold mb-1">{personalInfo.role}</p>
                <p className="text-xs text-[#404040]">
                  📍 {personalInfo.location} &nbsp;·&nbsp;
                  <span className="text-[#008000] font-bold">● Disponible remoto</span>
                </p>
              </div>
            </div>

            {/* Divider */}
            <div
              className="mb-4"
              style={{ borderTop: '1px solid #808080', borderBottom: '1px solid #ffffff' }}
              aria-hidden="true"
            />

            {/* Tagline marquee */}
            <div
              className="overflow-hidden mb-4 py-1"
              style={{
                background: '#000080',
                border: '2px solid',
                borderColor: '#808080 #ffffff #ffffff #808080',
                boxShadow: 'inset 1px 1px 0 #404040',
              }}
            >
              <p className="animate-marquee whitespace-nowrap text-xs text-white font-bold px-4">
                *** {personalInfo.tagline} *** Bienvenido a mi portfolio *** {personalInfo.tagline} ***
              </p>
            </div>

            {/* Bio */}
            <p className="text-[11px] text-black leading-relaxed mb-5">
              {personalInfo.bio}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 mb-5">
              <a
                href="#projects"
                className="px-4 py-1.5 text-xs font-bold text-black no-underline"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
              >
                Ver Proyectos
              </a>
              <a
                href="#contact"
                className="px-4 py-1.5 text-xs font-bold text-black no-underline"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
              >
                Contactar
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="px-4 py-1.5 text-xs font-bold text-black no-underline"
                style={{
                  background: '#c0c0c0',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
              >
                Enviar Email
              </a>
            </div>

            {/* Social links row */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[#404040] font-bold">Vínculos:</span>
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div
          className="flex items-center gap-2 px-2 h-6 text-[10px]"
          style={{
            borderTop: '1px solid #808080',
            background: '#c0c0c0',
          }}
        >
          <div
            className="flex-1 px-1"
            style={{
              border: '1px solid #808080',
              borderRight: '1px solid #ffffff',
              borderBottom: '1px solid #ffffff',
            }}
          >
            Listo
          </div>
          <div
            className="px-2"
            style={{
              border: '1px solid #808080',
              borderRight: '1px solid #ffffff',
              borderBottom: '1px solid #ffffff',
            }}
          >
            Mi zona de Internet
          </div>
        </div>
      </div>
    </section>
  )
}
