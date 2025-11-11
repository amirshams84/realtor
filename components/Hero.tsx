'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section
      id="section1-hero"
      className="relative min-h-screen flex items-center justify-center text-white overflow-hidden"
    >
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 transition-transform duration-700 ease-out hover:scale-100"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1510629326852-3f0946701bc6?ixid=Mnw0MTQ1MnwwfDF8c2VhcmNofDV8fG5laWdoYm9yaG9vZHxlbnwwfHx8fDE2NjU1MDMzODY&ixlib=rb-1.2.1&q=80&w=1920')",
          }}
        />
        {/* Modern Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-4">
              <span className="text-sm font-semibold">🏆 Voted Best Real Estate Team 2023</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="block mb-2 bg-gradient-to-r from-white via-teal-50 to-white bg-clip-text text-transparent">
                  The Abbas Team
                </span>
              </h1>
              
              {/* Subtitle */}
              <div className="space-y-3 max-w-2xl mx-auto">
                <p className="text-xl sm:text-2xl md:text-3xl font-light text-slate-100">
                  Your Trusted Real Estate Experts
                </p>
                <p className="text-lg sm:text-xl text-slate-200 font-light">
                  Serving Maryland, Pennsylvania & Virginia
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link
                href="/home-search"
                className="group relative px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20 min-w-[220px] text-center"
              >
                <span className="relative z-10">
                  Home Search
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              
              <Link
                href="/properties"
                className="group relative px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-white/20 min-w-[220px] text-center backdrop-blur-sm"
              >
                <span className="relative z-10">
                  Exclusive Listings
                </span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-4xl mx-auto">
              {[
                { label: 'Years Experience', value: '10+' },
                { label: 'Homes Sold', value: '100+' },
                { label: 'Happy Clients', value: '100+' },
                { label: 'Areas Served', value: '3 States' },
              ].map((stat, idx) => (
                <div key={idx} className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

