import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Gallery from '@/components/Gallery'
import Team from '@/components/Team'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'The Abbas Team | Real Estate Experts in Maryland, Pennsylvania & Virginia',
  description: 'Award-winning real estate team committed to 5-star service. Serving Maryland, Pennsylvania & Virginia. Your home is our priority!',
  openGraph: {
    title: 'The Abbas Team | Real Estate Experts',
    description: 'Award-winning real estate team committed to 5-star service. Your home is our priority!',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Abbas Team | Real Estate Experts',
    description: 'Award-winning real estate team committed to 5-star service. Your home is our priority!',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Gallery />
      <Team />
      <Testimonials />
      <Footer />
    </main>
  )
}

