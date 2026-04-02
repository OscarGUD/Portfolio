import type { Metadata } from 'next'
import { JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'
import JsonLd from '@/components/seo/JsonLd'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://oscar-uribe.dev'),
  title: {
    default: 'Oscar Gabriel Uribe Durán | Full Stack Developer',
    template: '%s | Oscar Uribe',
  },
  description:
    'Desarrollador Web Full Stack con 3 años de experiencia en aplicaciones web escalables. Especializado en React, Node.js, y arquitecturas cloud.',
  keywords: [
    'Full Stack Developer',
    'React',
    'Node.js',
    'Next.js',
    'TypeScript',
    'Firebase',
    'Google Cloud',
    'Jalisco',
    'México',
    'Desarrollador Web',
  ],
  authors: [{ name: 'Oscar Gabriel Uribe Durán' }],
  creator: 'Oscar Gabriel Uribe Durán',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://oscar-uribe.dev',
    siteName: 'Oscar Gabriel Uribe Durán',
    title: 'Oscar Gabriel Uribe Durán | Full Stack Developer',
    description:
      'Desarrollador Web Full Stack con 3 años de experiencia en aplicaciones web escalables.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Oscar Gabriel Uribe Durán - Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oscar Gabriel Uribe Durán | Full Stack Developer',
    description:
      'Desarrollador Web Full Stack con 3 años de experiencia en aplicaciones web escalables.',
    images: ['/og-image.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`scroll-smooth dark ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-charcoal-900 text-text-primary font-sans antialiased">
        <JsonLd />
        {children}
      </body>
    </html>
  )
}
