import Link from 'next/link'
import Image from 'next/image'

export default function Team() {
  return (
    <section
      id="section4-team"
      className="relative py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden shadow-2xl">
              <Image
                src="/get_to_know_us.jpg"
                alt="The Abbas Team"
                width={1200}
                height={1200}
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 60vw"
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="order-1 lg:order-2 space-y-8">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight uppercase">
              Get To Know Us
            </h2>

            {/* Content */}
            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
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
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="p-3 bg-teal-100 rounded-lg">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <a href="mailto:info@abbas-team.com" className="text-slate-900 font-semibold hover:text-teal-600 transition-colors">
                    info@abbas-team.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="p-3 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <a href="tel:5138271932" className="text-slate-900 font-semibold hover:text-emerald-600 transition-colors">
                    513-827-1932
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold rounded-lg hover:from-teal-700 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Meet the Team
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

