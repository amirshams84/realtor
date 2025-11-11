'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Image from 'next/image'

interface Property {
  id: string
  image: string
  price: string
  address: string
  bedrooms: number
  bathrooms: number
  squareFootage: number
  status: 'For Sale' | 'Sold' | 'Pending'
}

export default function HomeSearch() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('For sale')
  const [priceFilter, setPriceFilter] = useState('Any price')
  const [propertyTypeFilter, setPropertyTypeFilter] = useState('Property type')
  const [bedsBathsFilter, setBedsBathsFilter] = useState('Beds & Baths')
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list')
  const [properties] = useState<Property[]>([
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
      price: '$450,000',
      address: '123 Main St, Frederick, MD 21701',
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 1800,
      status: 'For Sale',
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      price: '$525,000',
      address: '456 Oak Ave, Frederick, MD 21701',
      bedrooms: 4,
      bathrooms: 3,
      squareFootage: 2400,
      status: 'For Sale',
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      price: '$380,000',
      address: '789 Elm St, Frederick, MD 21701',
      bedrooms: 2,
      bathrooms: 2,
      squareFootage: 1500,
      status: 'For Sale',
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      price: '$650,000',
      address: '321 Pine Rd, Frederick, MD 21701',
      bedrooms: 5,
      bathrooms: 4,
      squareFootage: 3200,
      status: 'For Sale',
    },
    {
      id: '5',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      price: '$295,000',
      address: '654 Maple Dr, Frederick, MD 21701',
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 1700,
      status: 'For Sale',
    },
    {
      id: '6',
      image: 'https://images.unsplash.com/photo-1600585154084-4c30f5b3c8a4?w=800',
      price: '$475,000',
      address: '987 Cedar Ln, Frederick, MD 21701',
      bedrooms: 4,
      bathrooms: 3,
      squareFootage: 2200,
      status: 'For Sale',
    },
    {
      id: '7',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      price: '$520,000',
      address: '111 Birch Way, Frederick, MD 21701',
      bedrooms: 4,
      bathrooms: 2,
      squareFootage: 2100,
      status: 'For Sale',
    },
    {
      id: '8',
      image: 'https://images.unsplash.com/photo-1600585152915-d0bec72a0c15?w=800',
      price: '$340,000',
      address: '222 Spruce St, Frederick, MD 21701',
      bedrooms: 3,
      bathrooms: 2,
      squareFootage: 1650,
      status: 'For Sale',
    },
    {
      id: '9',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      price: '$580,000',
      address: '333 Willow Ave, Frederick, MD 21701',
      bedrooms: 4,
      bathrooms: 3,
      squareFootage: 2600,
      status: 'For Sale',
    },
  ])

  return (
    <div className="min-h-screen bg-white" data-layout="fullscreen">
      <Navbar />
      
      {/* Modern Search Section */}
      <div className="pt-20 pb-8 bg-gradient-to-b from-white via-gray-50 to-white border-t border-gray-200">
        <div className="w-full pt-6">
          {/* Search, Filters, and View Toggle - All in one line, left-aligned */}
          <div className="flex flex-wrap items-center gap-3 mb-6 justify-between pl-4 sm:pl-6 lg:pl-8 pr-4 sm:pr-6 lg:pr-8">
            {/* Left side - Search and Filters */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Search Bar */}
              <div className="relative md:w-[450px] lg:w-[550px]">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  id="omni-search"
                  placeholder="Search by city, zip code, or address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 text-base border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white shadow-sm hover:shadow-md transition-shadow"
                />
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="px-5 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                Search
              </button>

              {/* Filter buttons */}
              <button
                type="button"
                className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                {statusFilter}
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                {priceFilter}
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                {propertyTypeFilter}
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                {bedsBathsFilter}
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                More options
              </button>
              <button
                type="button"
                className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-lg hover:border-teal-500 hover:bg-teal-50 transition-all text-sm font-medium shadow-sm hover:shadow-md whitespace-nowrap"
              >
                Save Search
              </button>
            </div>

            {/* Right side - View Toggle */}
            <div className="flex items-center bg-white border-2 border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`px-5 py-2.5 text-sm font-medium transition-all ${
                  viewMode === 'list'
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                List
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`px-5 py-2.5 text-sm font-medium transition-all ${
                  viewMode === 'map'
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                Map
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          {/* Title Section */}
          <div className="mb-4">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 uppercase">
              Real Estate & Homes for Sale
            </h1>
          </div>

          {/* Properties Grid */}
          {viewMode === 'list' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {properties.map((property) => (
                <div
                  key={property.id}
                  className="bg-white border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  {/* Property Image */}
                  <div className="relative w-full h-64 bg-gray-100 overflow-hidden">
                    <Image
                      src={property.image}
                      alt={property.address}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>

                  {/* Property Details */}
                  <div className="p-6">
                    {/* Price */}
                    <div className="mb-4">
                      <p className="text-2xl font-bold text-slate-900">
                        {property.price}
                      </p>
                    </div>

                    {/* Address */}
                    <p className="text-lg font-semibold text-slate-900 mb-4">
                      {property.address}
                    </p>

                    {/* Property Features */}
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                      <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
                      <span>{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
                      <span>{property.squareFootage.toLocaleString()} sq ft</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-100 rounded-md h-[600px] flex items-center justify-center">
              <div className="text-center text-gray-600">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-lg font-semibold">Map View</p>
                <p className="text-sm">Map integration coming soon</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
