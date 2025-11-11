'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'
import Image from 'next/image'
import Link from 'next/link'

const steps = [
  {
    step: 1,
    title: "Define Your Investment Goals",
    image: "/images/buyers/step-1.jpeg",
    description: "Before you start searching for rental properties, it's crucial to define your investment goals. Are you looking for long-term appreciation, monthly cash flow, or both? What's your target return on investment (ROI)? How much can you afford to invest upfront? Understanding your financial objectives will help you narrow down the type of properties that align with your investment strategy. Consider factors like location, property type (single-family, multi-family, commercial), and your timeline for returns.",
    layout: "straight"
  },
  {
    step: 2,
    title: "Research the Market",
    image: "/images/buyers/step-2.jpeg",
    description: "Thorough market research is essential for successful real estate investing. Analyze rental rates in your target areas, vacancy rates, property appreciation trends, and local economic indicators. Look for neighborhoods with strong job growth, good schools, and amenities that attract tenants. Understanding the local rental market will help you identify properties that can generate positive cash flow and appreciate over time. We can provide you with comprehensive market data and insights to guide your investment decisions.",
    layout: "reverse"
  },
  {
    step: 3,
    title: "Secure Financing",
    image: "/images/buyers/step-3.jpeg",
    description: "Investment property financing differs from primary residence loans. You'll typically need a larger down payment (often 20-25% or more) and may face higher interest rates. Explore different financing options including conventional loans, portfolio loans, or hard money lenders. Get pre-approved so you can move quickly when you find the right property. We work with trusted lenders who specialize in investment property financing and can help you secure the best terms for your situation.",
    layout: "straight"
  },
  {
    step: 4,
    title: "Find the Right Property",
    image: "/images/buyers/step-4.jpeg",
    description: "With your goals and financing in place, it's time to find investment properties that meet your criteria. We'll help you identify properties with strong rental potential, good condition, and favorable locations. Look for properties that need minimal repairs, have good rental history, or offer value-add opportunities. Consider factors like property taxes, insurance costs, and potential maintenance expenses when evaluating each property's profitability.",
    layout: "reverse"
  },
  {
    step: 5,
    title: "Conduct Due Diligence",
    image: "/images/buyers/step-5.jpeg",
    description: "Before making an offer, conduct thorough due diligence. This includes property inspections, reviewing rental history and current leases, checking for liens or title issues, and verifying all financial information. Calculate the property's net operating income (NOI), cap rate, and cash-on-cash return. Review local zoning laws and any HOA restrictions that might affect your rental plans. We'll guide you through this process to ensure you have all the information needed to make an informed investment decision.",
    layout: "straight"
  },
  {
    step: 6,
    title: "Make an Offer and Negotiate",
    image: "/images/buyers/step-6.jpeg",
    description: "Once you've found the right property, work with us to craft a competitive offer. Investment property negotiations often involve different considerations than residential purchases, such as existing tenant situations, repair credits, or seller financing options. We'll help you negotiate terms that protect your interests while making your offer attractive to the seller. Be prepared to move quickly, as good investment properties often receive multiple offers.",
    layout: "reverse"
  },
  {
    step: 7,
    title: "Close the Deal",
    image: "/images/buyers/step-7.jpeg",
    description: "After your offer is accepted, you'll proceed through the closing process. This includes finalizing financing, completing inspections, and handling all necessary paperwork. If the property has existing tenants, you'll need to review their leases and understand your responsibilities as the new landlord. We'll coordinate with all parties involved to ensure a smooth closing process and help you understand all the legal and financial aspects of your investment.",
    layout: "straight"
  },
  {
    step: 8,
    title: "Find the Right Tenant",
    image: "/images/buyers/step-8.jpeg",
    description: "Finding the right tenant is crucial for a successful rental investment. Develop a comprehensive tenant screening process that includes credit checks, employment verification, rental history, and background checks. Create clear rental criteria and application requirements. Market your property effectively through online listings, social media, and local advertising. Conduct thorough interviews and property showings to assess potential tenants. A good tenant pays rent on time, takes care of your property, and follows lease terms. We can help you develop effective screening criteria and connect you with tenant screening services to ensure you find reliable, responsible tenants for your investment property.",
    layout: "reverse"
  },
  {
    step: 9,
    title: "Manage Your Investment",
    image: "/images/buyers/step-9.jpeg",
    description: "Once you own the property and have tenants in place, effective management is key to maximizing your returns. Decide whether to self-manage or hire a property management company. If you're managing it yourself, you'll need to handle rent collection, maintenance requests, lease renewals, and legal compliance. We can connect you with reliable property management services or provide guidance on managing your investment property. Regular property maintenance, good tenant relationships, and staying informed about market conditions will help ensure your investment continues to perform well.",
    layout: "straight"
  }
]

export default function InvestorsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {/* Introduction Section */}
          <section className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center uppercase">
              A Step-by-Step Guide to Finding Rental Properties
            </h2>
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-slate-700 leading-relaxed text-center">
                Investing in rental properties can be a rewarding way to build wealth and generate passive income. Whether you&apos;re a first-time investor or looking to expand your portfolio, this comprehensive guide will walk you through the process of finding, purchasing, and managing rental properties. With the right strategy and expert guidance, you can make informed investment decisions that align with your financial goals.
              </p>
            </div>
          </section>

          {/* Steps Sections */}
          {steps.map((step, index) => (
            <section key={step.step} className="mb-16">
              <div className={`flex flex-col ${step.layout === 'reverse' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}>
                {/* Image Column */}
                <div className="w-full md:w-1/2">
                  <div className="relative h-[400px] md:h-[600px] overflow-hidden">
                    <Image
                      src={step.image}
                      alt={`Step ${step.step}: ${step.title}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                {/* Text Column */}
                <div className="w-full md:w-1/2">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 uppercase">
                    Step {step.step}: {step.title}
                  </h2>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </section>
          ))}

          {/* Congratulations Section */}
          <section className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center uppercase">
              Start Building Your Portfolio
            </h2>
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-slate-700 leading-relaxed text-center">
                Investing in rental properties is a journey that requires careful planning, research, and ongoing management. With the right properties and strategy, you can build a portfolio that generates steady income and appreciates over time. We&apos;re here to help you every step of the way, from finding the perfect investment property to managing your rental portfolio for long-term success.
              </p>
            </div>
          </section>

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

