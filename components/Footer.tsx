import Link from 'next/link'
import Image from 'next/image'

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ahiderabbasteam',
    icon: 'facebook',
    ariaLabel: 'FACEBOOK'
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ahiderabbasteam/',
    icon: 'instagram',
    ariaLabel: 'INSTAGRAM'
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@ahiderabbasteam',
    icon: 'youtube',
    ariaLabel: 'YOUTUBE'
  },
  {
    name: 'Zillow',
    href: 'https://www.zillow.com/profile/Ahider%20Abbas%20Team',
    icon: 'zillow',
    ariaLabel: 'ZILLOW'
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/ahiderabbasteam',
    icon: 'linkedin',
    ariaLabel: 'LINKEDIN'
  }
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="section5-footer" className="relative bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              The Abbas Team
            </h3>
            <p className="text-slate-300 mb-6 max-w-md">
              Award-winning real estate team committed to 5-star service. Your home is our priority!
            </p>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-600/20 rounded-lg">
                  <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href="mailto:info@abbas-team.com" className="text-slate-200 hover:text-white transition-colors">
                  info@abbas-team.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600/20 rounded-lg">
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href="tel:5138271932" className="text-slate-200 hover:text-white transition-colors">
                  513-827-1932
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-600/20 rounded-lg">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-slate-200">
                  241 E. 4th Street, Suite 205<br />
                  Frederick, MD 21701
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3 mb-6">
              {[
                { href: '/properties', label: 'Properties' },
                { href: '/home-search', label: 'Home Search' },
                { href: '/team', label: 'Meet the Team' },
                { href: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Realtor Logo - Small */}
            <div className="mt-6">
              <Image 
                src="/Realtor_logo.png" 
                alt="Realtor and Equal Housing Opportunity"
                width={120}
                height={40}
                className="h-auto object-contain opacity-80 brightness-0 invert"
              />
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center bg-slate-800 rounded-lg hover:bg-teal-600 transition-all duration-300 hover:scale-110"
                  aria-label={social.ariaLabel}
                >
                  <span className={`lp-i lp-i--${social.icon}`} aria-hidden="true"></span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-700 pt-8 mt-8">
          {/* Legal Text */}
          <div className="text-sm text-slate-300 mb-6 text-center">
            <p className="mb-2">
              All information is deemed reliable but not guaranteed and should be independently reviewed and verified.
            </p>
          </div>

          {/* Copyright */}
          <div className="text-sm text-slate-300 text-center">
            <p>
              © {currentYear} The Abbas Team. All rights reserved.{' '}
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

