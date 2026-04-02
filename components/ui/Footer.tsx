// Server Component
import { personalInfo } from '@/lib/data'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #d4d0c8 0%, #c0c0c0 100%)',
        borderTop: '2px solid #ffffff',
        borderBottom: '2px solid #808080',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-[10px] text-black font-bold">
          © {currentYear} {personalInfo.name} · Todos los derechos reservados
        </p>
        <p className="text-[10px] text-[#404040]">
          Hecho con Next.js &amp; Tailwind CSS &nbsp;·&nbsp;
          <span className="text-[#000080]">Windows 2000 Edition</span>
        </p>
      </div>
    </footer>
  )
}
