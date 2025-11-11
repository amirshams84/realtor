import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Seller's Guide | How to Sell Your Home | The Abbas Team",
  description: 'Complete step-by-step guide for selling your home. Learn how to get the best price for your property with The Abbas Team\'s expert guidance.',
  openGraph: {
    title: "Seller's Guide | The Abbas Team",
    description: 'Complete step-by-step guide for selling your home. Learn how to get the best price for your property.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Seller's Guide | The Abbas Team",
    description: 'Complete step-by-step guide for selling your home.',
  },
}

export default function SellersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

