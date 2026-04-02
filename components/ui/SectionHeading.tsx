// Server Component — no "use client"

interface SectionHeadingProps {
  children: React.ReactNode
  className?: string
}

export default function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-6 ${className}`}>
      {/* Win2K window title-bar style heading */}
      <div
        className="flex items-center gap-2 px-2 py-1 mb-4"
        style={{
          background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)',
          color: '#ffffff',
          fontWeight: 'bold',
          fontSize: '12px',
          letterSpacing: '0.02em',
        }}
      >
        {/* Folder icon */}
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
          <rect x="0" y="4" width="16" height="10" fill="#f0d040" stroke="#808000" strokeWidth="1" />
          <rect x="0" y="4" width="7" height="2" fill="#f0d040" />
          <rect x="0" y="2" width="7" height="3" fill="#f0d040" stroke="#808000" strokeWidth="1" />
        </svg>
        <h2 className="text-white text-xs font-bold uppercase tracking-widest">{children}</h2>
      </div>
    </div>
  )
}
