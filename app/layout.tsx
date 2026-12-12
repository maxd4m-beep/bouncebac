import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Archivo } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { CartProvider } from '@/components/cart-context'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-archivo',
})

export const metadata: Metadata = {
  title: 'BounceBackFiTT LLC — Mobile Personal Training',
  description:
    'BounceBackFiTT LLC is a mobile personal training and sports nutrition business dedicated to helping individuals of all fitness levels reclaim their health and fitness goals throughout Metro Atlanta and North Georgia.',
  generator: 'v0.app',
  icons: {
    icon: '/images/logo.webp',
    shortcut: '/images/logo.webp',
    apple: '/images/logo.webp',
  },
  openGraph: {
    title: 'BounceBackFiTT LLC — Mobile Personal Training',
    description:
      'Personalized mobile training and sports nutrition throughout Metro Atlanta and North Georgia.',
    type: 'website',
    images: [{ url: '/images/logo.webp', width: 512, height: 512, alt: 'BounceBackFiTT LLC logo' }],
  },
  twitter: {
    card: 'summary',
    title: 'BounceBackFiTT LLC — Mobile Personal Training',
    description: 'Personalized mobile training and sports nutrition throughout Metro Atlanta and North Georgia.',
    images: ['/images/logo.webp'],
  },
} 

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f6f4' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0c' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${archivo.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <CartProvider>
            <div className="gradient-backdrop" aria-hidden="true" />
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </CartProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
