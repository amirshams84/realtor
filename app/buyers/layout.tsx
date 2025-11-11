import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Buyer's Guide | First Time Home Buyer Guide | The Abbas Team",
  description: 'Complete step-by-step guide for first-time home buyers. Learn everything you need to know about buying your dream home with The Abbas Team.',
  openGraph: {
    title: "Buyer's Guide | The Abbas Team",
    description: 'Complete step-by-step guide for first-time home buyers. Learn everything you need to know about buying your dream home.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Buyer's Guide | The Abbas Team",
    description: 'Complete step-by-step guide for first-time home buyers.',
  },
}

export default function BuyersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

