// Server Component — no "use client"

interface SkillTagProps {
  skill: string
}

export default function SkillTag({ skill }: SkillTagProps) {
  return (
    <span
      className="inline-block text-[11px] text-black px-2 py-0.5 cursor-default"
      style={{
        background: '#c0c0c0',
        border: '2px solid',
        borderColor: '#ffffff #808080 #808080 #ffffff',
        boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
        fontFamily: 'Tahoma, Verdana, sans-serif',
      }}
    >
      {skill}
    </span>
  )
}
