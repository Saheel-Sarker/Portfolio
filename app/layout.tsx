import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import { Menu } from '@/components/ui/Menu'
import { Footer } from './footer'
import { SkyBackground } from '@/components/SkyBackground'
import { WEBSITE_URL } from '@/lib/constants'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff8ef' },
    { media: '(prefers-color-scheme: dark)', color: '#17132a' },
  ],
}

const description =
 "Full-stack developer (React, React Native, Node.js, Laravel, PostgreSQL, AWS) and Master of Computer Science student at Queen's researching the quality of AI-generated code."

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: 'Saheel Sarker · Full-stack developer',
  description,
  openGraph: {
    title: 'Saheel Sarker · Full-stack developer',
    description,
    url: WEBSITE_URL,
    siteName: 'Saheel Sarker',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saheel Sarker · Full-stack developer',
    description,
  },
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} bg-page font-sans text-fg antialiased`}
      >
        <ThemeProvider attribute="class" storageKey="theme" defaultTheme="light" enableSystem={false}>
          <SkyBackground />
          <div className="flex min-h-screen w-full flex-col overflow-x-clip">
            <Menu />
            <div className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
