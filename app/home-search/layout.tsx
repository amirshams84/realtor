import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home Search | Find Real Estate & Homes for Sale | The Abbas Team',
  description: 'Search for real estate and homes for sale in Maryland, Pennsylvania & Virginia. Use our advanced search filters to find your perfect property.',
  openGraph: {
    title: 'Home Search | The Abbas Team',
    description: 'Search for real estate and homes for sale. Use our advanced search filters to find your perfect property.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Search | The Abbas Team',
    description: 'Search for real estate and homes for sale.',
  },
}

export default function HomeSearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

