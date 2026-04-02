// Server Component — no "use client"
import type { ExperienceEntry } from '@/lib/data'

interface ExperienceCardProps {
  entry: ExperienceEntry
}

export default function ExperienceCard({ entry }: ExperienceCardProps) {
  return (
    <article className="relative pl-8">
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-cyan-accent shadow-[0_0_8px_var(--color-cyan-accent)]"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="bg-charcoal-800 border border-charcoal-600 rounded-xl p-6 hover:border-cyan-accent/30 transition-colors duration-300">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
          <div>
            <h3 className="font-mono text-lg font-semibold text-text-primary">
              {entry.role}
            </h3>
            <p className="text-cyan-accent font-medium text-sm">
              {entry.company}
            </p>
            <p className="text-text-muted text-sm">
              {entry.location}{entry.remote && ' · Remoto'}
            </p>
          </div>
          <time
            dateTime={`${entry.startDate}/${entry.endDate}`}
            className="text-text-muted text-sm font-mono shrink-0 sm:text-right"
          >
            {entry.period}
          </time>
        </div>

        {/* Bullets */}
        <ul className="space-y-2">
          {entry.bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-2 text-text-secondary text-sm">
              <span className="text-cyan-accent mt-1 shrink-0 font-mono text-xs" aria-hidden="true">▸</span>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
