// Server Component — no "use client"
import type { ExperienceEntry } from '@/lib/data'

interface ExperienceCardProps {
  entry: ExperienceEntry
}

export default function ExperienceCard({ entry }: ExperienceCardProps) {
  return (
    <article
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
        style={{ background: 'linear-gradient(90deg, #000080 0%, #1084d0 60%, #2a8fdf 100%)' }}
      >
        <div className="flex items-center gap-2">
          <span aria-hidden="true">💼</span>
          <span className="text-white text-xs font-bold">{entry.company} — {entry.role}</span>
        </div>
        <time
          dateTime={`${entry.startDate}/${entry.endDate}`}
          className="text-white text-[10px] font-mono"
        >
          {entry.period}
        </time>
      </div>

      {/* Body */}
      <div className="p-3">
        {/* Location badge */}
        <p className="text-[10px] text-[#404040] mb-3">
          📍 {entry.location}{entry.remote && ' · Remoto'}
        </p>

        {/* Bullets in a sunken text area */}
        <div
          className="p-2"
          style={{
            background: '#ffffff',
            border: '2px solid',
            borderColor: '#808080 #ffffff #ffffff #808080',
            boxShadow: 'inset 1px 1px 0 #404040, inset -1px -1px 0 #dfdfdf',
          }}
        >
          <ul className="space-y-1.5">
            {entry.bullets.map((bullet, index) => (
              <li key={index} className="flex items-start gap-2 text-[11px] text-black">
                <span className="text-[#000080] font-bold shrink-0" aria-hidden="true">▶</span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
