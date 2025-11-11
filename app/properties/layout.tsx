import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Properties | Featured & Sold Properties | The Abbas Team',
  description: 'Browse our featured properties and sold properties. Find your dream home or see our successful sales history in Maryland, Pennsylvania & Virginia.',
  openGraph: {
    title: 'Properties | The Abbas Team',
    description: 'Browse our featured properties and sold properties. Find your dream home or see our successful sales history.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Properties | The Abbas Team',
    description: 'Browse our featured properties and sold properties.',
  },
}

export default function PropertiesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

