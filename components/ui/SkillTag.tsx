// Server Component — no "use client"

interface SkillTagProps {
  skill: string
}

export default function SkillTag({ skill }: SkillTagProps) {
  return (
    <span className="inline-block bg-charcoal-800 text-text-secondary text-sm font-mono px-3 py-1.5 rounded-lg border border-charcoal-600 hover:border-cyan-accent/40 hover:text-cyan-accent transition-colors duration-200 cursor-default">
      {skill}
    </span>
  )
}
