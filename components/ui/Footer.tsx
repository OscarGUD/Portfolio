// Server Component
import { personalInfo } from '@/lib/data'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-charcoal-700 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-text-muted text-sm">
        <p className="font-mono">
          <span className="text-cyan-accent">{'<'}</span>
          {personalInfo.name}
          <span className="text-cyan-accent">{' />'}</span>
        </p>
        <p>© {currentYear} · Hecho con Next.js & Tailwind CSS</p>
      </div>
    </footer>
  )
}
