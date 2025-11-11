import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Investor\'s Guide | Rental Property Investment Guide | The Abbas Team',
  description: 'Complete guide to finding and managing rental properties. Learn how to build your real estate investment portfolio with The Abbas Team.',
  openGraph: {
    title: 'Investor\'s Guide | The Abbas Team',
    description: 'Complete guide to finding and managing rental properties. Learn how to build your real estate investment portfolio.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investor\'s Guide | The Abbas Team',
    description: 'Complete guide to finding and managing rental properties.',
  },
}

export default function InvestorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

