// Server Component — no "use client"

interface SectionHeadingProps {
  children: React.ReactNode
  className?: string
}

export default function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <h2 className={`font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary mb-8 md:mb-12 ${className}`}>
      <span className="text-cyan-accent" aria-hidden="true">{'{ '}</span>
      {children}
      <span className="text-cyan-accent" aria-hidden="true">{' }'}</span>
    </h2>
  )
}
