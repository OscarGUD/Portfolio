import { SOCIAL_LINKS } from '@/lib/constants'

const links = [
  {
    href: SOCIAL_LINKS.github,
    label: 'GitHub de Oscar Uribe',
    text: 'GitHub',
    external: true,
  },
  {
    href: SOCIAL_LINKS.linkedin,
    label: 'LinkedIn de Oscar Uribe',
    text: 'LinkedIn',
    external: true,
  },
  {
    href: `mailto:${SOCIAL_LINKS.email}`,
    label: 'Enviar email a Oscar Uribe',
    text: 'Email',
    external: false,
  },
]

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-2">
      {links.map(({ href, label, text, external }) => (
        <a
          key={text}
          href={href}
          aria-label={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="px-2 py-0.5 text-[11px] font-bold text-[#0000ee] no-underline hover:bg-[#000080] hover:text-white"
          style={{
            background: '#c0c0c0',
            border: '2px solid',
            borderColor: '#ffffff #808080 #808080 #ffffff',
            boxShadow: 'inset 1px 1px 0 #dfdfdf, inset -1px -1px 0 #404040',
          }}
        >
          {text}
        </a>
      ))}
    </div>
  )
}
