'use client'

import { useState } from 'react'
import { NAV_LINKS } from '@/lib/constants'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {/* Classic Win2K taskbar */}
      <nav
        aria-label="Navegación principal"
        style={{
          background: 'linear-gradient(180deg, #d4d0c8 0%, #c0c0c0 100%)',
          borderTop: '2px solid #ffffff',
          borderBottom: '2px solid #808080',
          boxShadow: '0 2px 0 #404040',
        }}
      >
        <div className="max-w-none px-2 flex items-center gap-1 h-10">
          {/* Start-button-style logo */}
          <a
            href="#hero"
            className="flex items-center gap-1.5 px-3 h-7 text-xs font-bold text-[#000000] no-underline"
            style={{
              background: 'linear-gradient(180deg, #d4d0c8 0%, #c0c0c0 100%)',
              border: '2px solid',
              borderColor: '#ffffff #808080 #808080 #ffffff',
              boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
            }}
          >
            {/* Win logo pixel art */}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
              <rect x="1" y="1" width="6" height="6" fill="#ff0000" />
              <rect x="9" y="1" width="6" height="6" fill="#00ff00" />
              <rect x="1" y="9" width="6" height="6" fill="#0000ff" />
              <rect x="9" y="9" width="6" height="6" fill="#ffff00" />
            </svg>
            <span>Oscar.exe</span>
          </a>

          {/* Separator */}
          <div className="h-7 w-px mx-1" style={{ borderLeft: '1px solid #808080', borderRight: '1px solid #ffffff' }} aria-hidden="true" />

          {/* Desktop nav links as taskbar buttons */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-center h-7 px-3 text-xs font-normal text-[#000000] no-underline hover:text-[#000000]"
                style={{
                  background: 'linear-gradient(180deg, #d4d0c8 0%, #c0c0c0 100%)',
                  border: '2px solid',
                  borderColor: '#ffffff #808080 #808080 #ffffff',
                  boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
                }}
                onMouseDown={(e) => {
                  const target = e.currentTarget as HTMLElement
                  target.style.borderColor = '#808080 #ffffff #ffffff #808080'
                  target.style.boxShadow = 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf'
                }}
                onMouseUp={(e) => {
                  const target = e.currentTarget as HTMLElement
                  target.style.borderColor = '#ffffff #808080 #808080 #ffffff'
                  target.style.boxShadow = 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040'
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* System tray area */}
          <div
            className="hidden md:flex items-center gap-2 px-2 h-7 text-xs text-[#000000]"
            style={{
              border: '2px solid',
              borderColor: '#808080 #ffffff #ffffff #808080',
              boxShadow: 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf',
              background: '#c0c0c0',
            }}
          >
            <span aria-hidden="true">📡</span>
            <time suppressHydrationWarning>
              {new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}
            </time>
          </div>

          {/* Mobile hamburger as Win button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            className="md:hidden flex flex-col justify-center items-center w-8 h-7 gap-1"
            style={{
              background: '#c0c0c0',
              border: '2px solid',
              borderColor: isOpen ? '#808080 #ffffff #ffffff #808080' : '#ffffff #808080 #808080 #ffffff',
              boxShadow: isOpen
                ? 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf'
                : 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
            }}
          >
            <span className="block w-4 h-0.5 bg-black" />
            <span className="block w-4 h-0.5 bg-black" />
            <span className="block w-4 h-0.5 bg-black" />
          </button>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div
            className="md:hidden"
            style={{
              background: '#c0c0c0',
              borderTop: '1px solid #808080',
            }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center min-h-8 px-4 text-xs text-[#000000] no-underline hover:bg-[#000080] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
