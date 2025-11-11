import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Meet the Team | The Abbas Team',
  description: 'Get to know the dedicated professionals behind The Abbas Team. Award-winning real estate agents committed to 5-star service.',
  openGraph: {
    title: 'Meet the Team | The Abbas Team',
    description: 'Get to know the dedicated professionals behind The Abbas Team. Award-winning real estate agents committed to 5-star service.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meet the Team | The Abbas Team',
    description: 'Get to know the dedicated professionals behind The Abbas Team.',
  },
}

export default function Team() {
  const teamMembers = [
    {
      name: 'Haider Abbas',
      image: '/get_to_know_us.jpg',
      description: 'Named the WINNER in the 2023 Best Residential Real Estate Team category in the Frederick News Post\'s Best of the Best contest! The Abbas Team has hand picked agents that demonstrate not only a keen sense for real estate but also a willingness to treat every client like family. We are committed to 5-star service for every transaction, no matter how big or small. Your home is our priority! This award-winning team was founded in 2018 and we love helping clients buy and sell homes. Contact us today and become one of the family!',
    },
    {
      name: 'Shari Mostofi',
      image: '/get_to_know_us.jpg',
      description: 'Named the WINNER in the 2023 Best Residential Real Estate Team category in the Frederick News Post\'s Best of the Best contest! The Abbas Team has hand picked agents that demonstrate not only a keen sense for real estate but also a willingness to treat every client like family. We are committed to 5-star service for every transaction, no matter how big or small. Your home is our priority! This award-winning team was founded in 2018 and we love helping clients buy and sell homes. Contact us today and become one of the family!',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 uppercase">
              Meet the Team
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Get to know the dedicated professionals behind The Abbas Team
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative w-full h-64 md:h-80 bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Content */}
                <div className="p-4 lg:p-6">
                  <h2 className="text-2xl font-bold text-slate-900 mb-3 uppercase">
                    {member.name}
                  </h2>
                  
                  <div className="space-y-3 text-base text-slate-700 leading-relaxed">
                    <p>
                      Named the <strong className="text-slate-900">WINNER</strong> in the 2023 Best Residential Real Estate Team category in the Frederick News Post&apos;s Best of the Best contest! The Abbas Team has hand picked agents that demonstrate not only a keen sense for real estate but also a willingness to treat every client like family.
                    </p>
                    <p>
                      We are committed to <strong className="text-slate-900">5-star service</strong> for every transaction, no matter how big or small. Your home is our priority!
                    </p>
                    <p>
                      This award-winning team was founded in 2018 and we love helping clients buy and sell homes. <strong className="text-slate-900">Contact us today and become one of the family!</strong>
                    </p>
                  </div>

                  {/* Contact Info */}
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-teal-100">
                          <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Email</p>
                          <a href="mailto:info@abbas-team.com" className="text-sm text-slate-900 font-semibold hover:text-teal-600 transition-colors">
                            info@abbas-team.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-100">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Phone</p>
                          <a href="tel:5138271932" className="text-sm text-slate-900 font-semibold hover:text-emerald-600 transition-colors">
                            513-827-1932
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

