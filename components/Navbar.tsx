'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isResourcesOpen, setIsResourcesOpen] = useState(false)
  const resourcesTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    if (isHomePage) {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50)
      }
      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }
  }, [isHomePage])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    document.body.style.overflow = !isMenuOpen ? 'hidden' : 'auto'
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    document.body.style.overflow = 'auto'
  }

  const handleResourcesMouseEnter = () => {
    // Clear any pending timeout
    if (resourcesTimeoutRef.current) {
      clearTimeout(resourcesTimeoutRef.current)
      resourcesTimeoutRef.current = null
    }
    setIsResourcesOpen(true)
  }

  const handleResourcesMouseLeave = () => {
    // Add a delay before closing to allow user to move mouse to dropdown
    resourcesTimeoutRef.current = setTimeout(() => {
      setIsResourcesOpen(false)
      resourcesTimeoutRef.current = null
    }, 200) // 200ms delay
  }

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (resourcesTimeoutRef.current) {
        clearTimeout(resourcesTimeoutRef.current)
      }
    }
  }, [])

  const navLinks = [
    { href: '/properties', label: 'Properties' },
    { href: '/home-search', label: 'Home Search' },
  ]

  const navLinksAfterResources = [
    { href: '/team', label: 'Meet the Team' },
    { href: '/contact', label: 'Contact Us' },
  ]

  const resourcesLinks = [
    { href: '/buyers', label: "Buyer's Guide" },
    { href: '/sellers', label: "Seller's Guide" },
    { href: '/investors', label: "Investor's Guide" },
    { href: '/tools', label: 'Tools' },
  ]

  return (
    <>
      <nav
        id="section0-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isHomePage
            ? isScrolled
              ? 'bg-white/95 backdrop-blur-md shadow-lg'
              : 'bg-transparent'
            : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className={`text-2xl md:text-3xl font-bold transition-all duration-300 ${
                isHomePage
                  ? isScrolled ? 'text-slate-900' : 'text-white'
                  : 'text-slate-900'
              } group-hover:text-teal-600`}>
                The Abbas Team
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-5 py-3 rounded-lg text-base font-medium transition-all duration-300 relative group ${
                    isHomePage
                      ? isScrolled
                        ? 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
              ))}
              
              {/* Resources Dropdown */}
              <div 
                className="relative"
                onMouseEnter={handleResourcesMouseEnter}
                onMouseLeave={handleResourcesMouseLeave}
              >
                <button
                  className={`px-5 py-3 rounded-lg text-base font-medium transition-all duration-300 relative group ${
                    isHomePage
                      ? isScrolled
                        ? 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1">
                    Resources
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${isResourcesOpen ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </button>
                
                {/* Dropdown Menu */}
                {isResourcesOpen && (
                  <div 
                    className="absolute top-full left-0 pt-2 w-56 z-50"
                    onMouseEnter={handleResourcesMouseEnter}
                    onMouseLeave={handleResourcesMouseLeave}
                  >
                    <div className="bg-white rounded-lg shadow-xl border border-slate-200 py-2">
                      {resourcesLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block px-4 py-3 text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {navLinksAfterResources.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-5 py-3 rounded-lg text-base font-medium transition-all duration-300 relative group ${
                    isHomePage
                      ? isScrolled
                        ? 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
              ))}

              <a
                href="tel:5138271932"
                className={`ml-4 px-6 py-3 rounded-lg text-base font-semibold transition-all duration-300 ${
                  isHomePage
                    ? isScrolled
                      ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-md hover:shadow-lg'
                      : 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30'
                    : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md hover:shadow-lg'
                }`}
              >
                513-827-1932
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden relative w-10 h-10 flex flex-col justify-center items-center z-50"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span
                className={`absolute w-6 h-0.5 transition-all duration-300 ${
                  isHomePage && !isScrolled ? 'bg-white' : 'bg-slate-900'
                } ${isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'}`}
              />
              <span
                className={`absolute w-6 h-0.5 transition-all duration-300 ${
                  isHomePage && !isScrolled ? 'bg-white' : 'bg-slate-900'
                } ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}
              />
              <span
                className={`absolute w-6 h-0.5 transition-all duration-300 ${
                  isHomePage && !isScrolled ? 'bg-white' : 'bg-slate-900'
                } ${isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'}`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-full bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      >
        <div
          className={`bg-white h-full w-80 max-w-[90vw] shadow-2xl transform transition-transform duration-300 ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <div className="text-xl font-bold text-slate-900">Menu</div>
            <button
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="p-6">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-4 py-4 rounded-lg text-slate-700 text-lg font-medium hover:bg-teal-50 hover:text-teal-600 transition-colors"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              
              {/* Resources Section in Mobile Menu */}
              <li>
                <div className="px-4 py-2 text-slate-500 text-sm font-semibold uppercase tracking-wider">
                  Resources
                </div>
                <ul className="mt-2 space-y-1">
                  {resourcesLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block px-6 py-3 rounded-lg text-slate-700 text-base font-medium hover:bg-teal-50 hover:text-teal-600 transition-colors"
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              {navLinksAfterResources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-4 py-4 rounded-lg text-slate-700 text-lg font-medium hover:bg-teal-50 hover:text-teal-600 transition-colors"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              
              <li className="pt-4">
                <a
                  href="tel:5138271932"
                  className="block px-4 py-4 rounded-lg bg-teal-600 text-white text-lg font-semibold text-center hover:bg-teal-700 transition-colors"
                  onClick={closeMenu}
                >
                  513-827-1932
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

