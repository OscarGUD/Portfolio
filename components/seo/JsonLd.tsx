// Server Component — no "use client"
import { SITE_URL, SOCIAL_LINKS } from '@/lib/constants'
import { personalInfo } from '@/lib/data'

export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.name,
    jobTitle: personalInfo.role,
    description: personalInfo.bio,
    url: SITE_URL,
    email: personalInfo.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jalisco',
      addressCountry: 'MX',
    },
    sameAs: [
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
