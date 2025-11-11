'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'

interface Property {
  image: string | null
  price: string | null
  address: string | null
  bedrooms: string | null
  bathrooms: string | null
  squareFootage: string | null
  link: string | null
  soldDate: string | null
  closingPrice: string | null
  represented: string | null
}

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([])
  const [soldCurrentPage, setSoldCurrentPage] = useState(1)
  const [featuredCurrentPage, setFeaturedCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const propertiesPerPage = 4
  const featuredSectionRef = useRef<HTMLHeadingElement>(null)
  const soldSectionRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Load properties from JSON file
    fetch('/sold-properties.json')
      .then(res => res.json())
      .then(data => {
        setProperties(data.properties || [])
        setLoading(false)
      })
              .catch(() => {
                // Silently handle error - properties will show as empty
                setLoading(false)
              })
  }, [])

  // Calculate pagination for Sold section
  const soldTotalPages = Math.ceil(properties.length / propertiesPerPage)
  const soldStartIndex = (soldCurrentPage - 1) * propertiesPerPage
  const soldEndIndex = soldStartIndex + propertiesPerPage
  const soldProperties = properties.slice(soldStartIndex, soldEndIndex)

  // Calculate pagination for Featured section
  const featuredTotalPages = Math.ceil(properties.length / propertiesPerPage)
  const featuredStartIndex = (featuredCurrentPage - 1) * propertiesPerPage
  const featuredEndIndex = featuredStartIndex + propertiesPerPage
  const featuredProperties = properties.slice(featuredStartIndex, featuredEndIndex)

  const goToSoldPage = (page: number) => {
    if (page >= 1 && page <= soldTotalPages) {
      setSoldCurrentPage(page)
      // Scroll to show section title and pagination
      setTimeout(() => {
        if (soldSectionRef.current) {
          // Calculate position to show title below navbar, leaving room for pagination
          const rect = soldSectionRef.current.getBoundingClientRect()
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop
          const targetPosition = rect.top + scrollTop - 75 // Reduced offset to leave more space for pagination
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    }
  }

  const goToFeaturedPage = (page: number) => {
    if (page >= 1 && page <= featuredTotalPages) {
      setFeaturedCurrentPage(page)
      // Scroll to show section title and pagination
      setTimeout(() => {
        if (featuredSectionRef.current) {
          // Calculate position to show title below navbar, leaving room for pagination
          const rect = featuredSectionRef.current.getBoundingClientRect()
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop
          const targetPosition = rect.top + scrollTop - 75 // Reduced offset to leave more space for pagination
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          })
        }
      }, 100)
    }
  }

  // Property Card Component
  const PropertyCard = ({ property, index }: { property: Property; index: number }) => (
    <div
      key={index}
      onClick={() => setSelectedProperty(property)}
      className="bg-white border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Property Image */}
      <div className="relative w-full h-64 bg-slate-100">
        {property.image ? (
          <Image
            src={property.image}
            alt={property.address || 'Property'}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-200">
            <svg className="w-16 h-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-6">
        {/* Price */}
        <div className="mb-4">
          <p className="text-2xl font-bold text-slate-900">
            {property.closingPrice || property.price || 'Price not available'}
          </p>
          {property.soldDate && (
            <p className="text-sm text-slate-500 mt-1">
              Sold: {property.soldDate}
            </p>
          )}
        </div>

        {/* Address */}
        <p className="text-lg font-semibold text-slate-900 mb-4">
          {property.address || 'Address not available'}
        </p>

        {/* Property Features */}
        <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-600">
          {property.bedrooms && (
            <div className="flex items-center gap-2">
              <img 
                src="/bed-icon.svg" 
                alt="Bedrooms" 
                className="w-5 h-5"
                style={{ filter: 'brightness(0) saturate(100%) invert(20%) sepia(95%) saturate(2000%) hue-rotate(160deg) brightness(0.9) contrast(1.1)' }}
              />
              <span>{property.bedrooms} {property.bedrooms === '1' ? 'Bed' : 'Beds'}</span>
            </div>
          )}
          {property.bathrooms && (
            <div className="flex items-center gap-2">
              <img 
                src="/bathtub-icon.svg" 
                alt="Bathrooms" 
                className="w-5 h-5"
                style={{ filter: 'brightness(0) saturate(100%) invert(20%) sepia(95%) saturate(2000%) hue-rotate(160deg) brightness(0.9) contrast(1.1)' }}
              />
              <span>{property.bathrooms} {property.bathrooms === '1' ? 'Bath' : 'Baths'}</span>
            </div>
          )}
          {property.squareFootage && (
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              <span>{parseInt(property.squareFootage).toLocaleString()} sq ft</span>
            </div>
          )}
        </div>

        {/* Represented Badge */}
        {property.represented && (
          <div className="mb-4">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              property.represented === 'Buyer' 
                ? 'bg-teal-100 text-teal-700' 
                : 'bg-emerald-100 text-emerald-700'
            }`}>
              Represented: {property.represented}
            </span>
          </div>
        )}
      </div>
    </div>
  )

  // Pagination Component
  const Pagination = ({ 
    currentPage, 
    totalPages, 
    onPageChange, 
    startIndex, 
    endIndex, 
    totalItems 
  }: { 
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
    startIndex: number
    endIndex: number
    totalItems: number
  }) => (
    <>
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 border border-slate-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            aria-label="Previous page"
          >
            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === page
                    ? 'bg-teal-600 text-white'
                    : 'border border-slate-300 hover:bg-slate-50'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 border border-slate-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            aria-label="Next page"
          >
            <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {/* Results Info */}
      <div className="text-center mt-4 text-sm text-slate-600">
        Showing {startIndex + 1}-{Math.min(endIndex, totalItems)} of {totalItems} properties
      </div>
    </>
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
          <div className="pt-6">
            <div className="text-center">
              <p className="text-slate-600">Loading properties...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {properties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-600">No properties found.</p>
            </div>
          ) : (
            <>
              {/* Featured Properties Section */}
              <section className="mb-16">
                <h2 ref={featuredSectionRef} className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center scroll-mt-24 uppercase">Featured Properties</h2>
                
                {/* Properties Grid - 2 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {featuredProperties.map((property, index) => (
                    <PropertyCard key={index} property={property} index={index} />
                  ))}
                </div>

                {/* Featured Section Pagination */}
                <Pagination
                  currentPage={featuredCurrentPage}
                  totalPages={featuredTotalPages}
                  onPageChange={goToFeaturedPage}
                  startIndex={featuredStartIndex}
                  endIndex={featuredEndIndex}
                  totalItems={properties.length}
                />
              </section>

              {/* Sold Properties Section */}
              <section className="mb-16">
                <h2 ref={soldSectionRef} className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center scroll-mt-24 uppercase">Sold Properties</h2>
                
                {/* Properties Grid - 2 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {soldProperties.map((property, index) => (
                    <PropertyCard key={index} property={property} index={index} />
                  ))}
                </div>

                {/* Sold Section Pagination */}
                <Pagination
                  currentPage={soldCurrentPage}
                  totalPages={soldTotalPages}
                  onPageChange={goToSoldPage}
                  startIndex={soldStartIndex}
                  endIndex={soldEndIndex}
                  totalItems={properties.length}
                />
              </section>
            </>
          )}

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
      
      <Footer />

      {/* Property Detail Modal */}
      {selectedProperty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4 overflow-y-auto"
          onClick={() => setSelectedProperty(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Large Property Image */}
            <div className="relative w-full h-[600px] bg-slate-200">
              {selectedProperty.image ? (
                <Image
                  src={selectedProperty.image}
                  alt={selectedProperty.address || 'Property'}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-200">
                  <svg className="w-24 h-24 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
              )}
            </div>

            {/* Property Details */}
            <div className="p-8">
              {/* Price and Sold Date */}
              <div className="mb-6">
                <p className="text-4xl font-bold text-slate-900 mb-2">
                  {selectedProperty.closingPrice || selectedProperty.price || 'Price not available'}
                </p>
                {selectedProperty.soldDate && (
                  <p className="text-lg text-slate-600">
                    Sold on {selectedProperty.soldDate}
                  </p>
                )}
              </div>

              {/* Address */}
              <p className="text-2xl font-bold text-slate-900 mb-6">
                {selectedProperty.address || 'Address not available'}
              </p>

              {/* Property Features Grid */}
              <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b border-slate-200">
                {selectedProperty.bedrooms && (
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                    <div className="flex justify-center mb-2">
                      <img 
                        src="/bed-icon.svg" 
                        alt="Bedrooms" 
                        className="w-8 h-8"
                        style={{ filter: 'brightness(0) saturate(100%) invert(20%) sepia(95%) saturate(2000%) hue-rotate(160deg) brightness(0.9) contrast(1.1)' }}
                      />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{selectedProperty.bedrooms}</p>
                    <p className="text-sm text-slate-600">{selectedProperty.bedrooms === '1' ? 'Bedroom' : 'Bedrooms'}</p>
                  </div>
                )}
                {selectedProperty.bathrooms && (
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                    <div className="flex justify-center mb-2">
                      <img 
                        src="/bathtub-icon.svg" 
                        alt="Bathrooms" 
                        className="w-8 h-8"
                        style={{ filter: 'brightness(0) saturate(100%) invert(20%) sepia(95%) saturate(2000%) hue-rotate(160deg) brightness(0.9) contrast(1.1)' }}
                      />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{selectedProperty.bathrooms}</p>
                    <p className="text-sm text-slate-600">{selectedProperty.bathrooms === '1' ? 'Bathroom' : 'Bathrooms'}</p>
                  </div>
                )}
                {selectedProperty.squareFootage && (
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                    <div className="flex justify-center mb-2">
                      <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{parseInt(selectedProperty.squareFootage).toLocaleString()}</p>
                    <p className="text-sm text-slate-600">Square Feet</p>
                  </div>
                )}
              </div>

              {/* Represented Badge */}
              {selectedProperty.represented && (
                <div className="mb-6">
                  <span className={`inline-block px-4 py-2 rounded-lg text-sm font-semibold ${
                    selectedProperty.represented === 'Buyer' 
                      ? 'bg-teal-100 text-teal-700' 
                      : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    Represented: {selectedProperty.represented}
                  </span>
                </div>
              )}

              {/* View on Zillow Button */}
              {selectedProperty.link && (
                <a
                  href={selectedProperty.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold rounded-lg hover:from-teal-700 hover:to-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  View Full Details on Zillow
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

