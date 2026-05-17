import type { Metadata } from 'next'
import { Comic_Neue } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const comicNeue = Comic_Neue({ 
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-comic'
});

export const metadata: Metadata = {
  title: '🎂 FELIZ CUMPLEAÑOS 🎂',
  description: 'La landing más cutre del mundo',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${comicNeue.variable} font-comic antialiased bg-transparent`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
