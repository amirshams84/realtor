import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | The Abbas Team | Real Estate Experts',
  description: 'Contact The Abbas Team for all your real estate needs. Get in touch with our award-winning team serving Maryland, Pennsylvania & Virginia.',
  openGraph: {
    title: 'Contact Us | The Abbas Team',
    description: 'Contact The Abbas Team for all your real estate needs. Get in touch with our award-winning team.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | The Abbas Team',
    description: 'Contact The Abbas Team for all your real estate needs.',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

