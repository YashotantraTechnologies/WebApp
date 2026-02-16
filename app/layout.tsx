import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const _jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'Yashotantra Technologies | Web, Android & iOS Development',
  description: 'Architecting the Future of Web, Android, and iOS. From scalable blockchain infrastructure to high-performance mobile ecosystems.',
  generator: 'Yashotantra Technologies',
  manifest: '/manifest.json',
  keywords: ['web development', 'android development', 'ios development', 'blockchain', 'software house'],
  authors: [{ name: 'Suraj Waghmare' }],
}

export const viewport: Viewport = {
  themeColor: '#1cc8cf',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
