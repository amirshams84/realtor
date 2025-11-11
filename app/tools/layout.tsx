import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Real Estate Tools | Mortgage Calculator & Rental Calculator | The Abbas Team',
  description: 'Use our free real estate calculators: mortgage calculator and rental property calculator. Calculate monthly payments, ROI, and more.',
  openGraph: {
    title: 'Real Estate Tools | The Abbas Team',
    description: 'Use our free real estate calculators: mortgage calculator and rental property calculator.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Estate Tools | The Abbas Team',
    description: 'Use our free real estate calculators: mortgage calculator and rental property calculator.',
  },
}

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

