'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function RightSidePanel() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isHomeSearchPage = pathname === '/home-search'

  // Don't render on home search page
  if (isHomeSearchPage) {
    return null
  }

  const togglePanel = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={togglePanel}
        className={`fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-teal-600 text-white px-4 py-8 rounded-l-lg shadow-lg hover:bg-teal-700 transition-all duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-0'
        }`}
        aria-label="Toggle side panel"
      >
        <svg
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Panel Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={togglePanel}
        />
      )}

      {/* Side Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-80 max-w-[90vw] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Panel Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-teal-600 to-emerald-600">
          <h2 className="text-xl font-bold text-white">Quick Links</h2>
          <button
            onClick={togglePanel}
            className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Close panel"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Panel Content */}
        <div className="p-6 overflow-y-auto h-[calc(100%-80px)]">
          {/* Contact Information */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 uppercase">Contact Us</h3>
            <div className="space-y-4">
              <a
                href="tel:5138271932"
                className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-teal-50 transition-colors"
              >
                <div className="p-2 bg-teal-100">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="text-slate-900 font-semibold">513-827-1932</p>
                </div>
              </a>

              <a
                href="mailto:info@abbas-team.com"
                className="flex items-center gap-3 p-3 bg-slate-50 hover:bg-teal-50 transition-colors"
              >
                <div className="p-2 bg-teal-100">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="text-slate-900 font-semibold">info@abbas-team.com</p>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 uppercase">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/properties"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/home-search"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Home Search
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Meet the Team
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 uppercase">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/buyers"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Buyer&apos;s Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/sellers"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Seller&apos;s Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/investors"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Investor&apos;s Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  onClick={togglePanel}
                  className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            onClick={togglePanel}
            className="block w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold text-center hover:from-teal-700 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            Get Started Today
          </Link>
        </div>
      </div>
    </>
  )
}

