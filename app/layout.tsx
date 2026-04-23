import type { Metadata } from 'next'
import './globals.css'

// ── SEO Metadata ─────────────────────────────────────────────────────────────
// Edit these to match your actual details
export const metadata: Metadata = {
  title: 'Awa Penn Strength — Graphic Designer',
  description:
    'Graphic designer creating professional social media content, event branding, and visual identities for NGOs and organizations across Cameroon.',
  keywords: ['graphic design', 'social media design', 'visual identity', 'Cameroon', 'NGO design'],
  authors: [{ name: 'Awa Penn Strength' }],
  openGraph: {
    title: 'Awa Penn Strength — Graphic Designer',
    description: 'Professional visual content for NGOs and organizations across Cameroon.',
    url: 'https://strengthawa.surge.sh',
    siteName: 'APS Portfolio',
    // REPLACE: Add your actual OG image at /public/og-image.jpg (1200x630px)
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Awa Penn Strength — Graphic Designer',
    description: 'Professional visual content for NGOs and organizations across Cameroon.',
  },
  // REPLACE: Add your favicon at /public/favicon.ico
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0A0A0A] text-[#F5F5F0] font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
