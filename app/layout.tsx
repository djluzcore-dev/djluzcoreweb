import type { Metadata } from 'next'
import { Providers } from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'DjLuzCore - Programem l\'energia de la teva festa',
  description: 'DJ DjLuzCore - Reserves de DJ per a les teves festes i eventos',
  keywords: 'DJ, DjLuzCore, música, festes, eventos, reserves, Barcelona',
  openGraph: {
    title: 'DjLuzCore - Programem l\'energia de la teva festa',
    description: 'DJ DjLuzCore - Reserves de DJ per a les teves festes i eventos',
    url: 'https://djluzcore.com',
    siteName: 'DjLuzCore',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ca">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <div className="animated-bg" />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
