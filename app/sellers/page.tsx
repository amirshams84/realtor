'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'
import Image from 'next/image'
import Link from 'next/link'

const steps = [
  {
    step: 1,
    title: "Understand Why You're Selling",
    image: "/images/sellers/step-1.jpeg",
    description: "What do you want to accomplish with the sale of your home? Do you want to make a certain amount of money that you can put toward a larger or nicer home? Do you need to sell it as soon as possible to facilitate a move to a new city or area? Once you understand your needs, you can better craft your offer. For example, if you need to sell quickly, you might want to price your home lower than if your goal is to make a certain profit margin. Make sure you convey these needs to your Realtor® once you choose one so he or she can adjust your selling price accordingly.",
    layout: "straight"
  },
  {
    step: 2,
    title: "Determine Selling Price",
    image: "/images/sellers/step-2.jpeg",
    description: "Knowing how to price your home is one of the most important parts of the selling process. When you set a fair price in the beginning, you'll get the most interest from other real estate agents and prospective buyers. Overpricing your home could lead to reduced interest, and underpricing leads to receiving less than what your home is worth. Working with a real estate agent is the best way to determine the right selling price for your home. An agent with experience can determine what other comparable homes are selling for, evaluate the current market, and may even suggest a home appraisal.",
    layout: "reverse"
  },
  {
    step: 3,
    title: "Start Preparations",
    image: "/images/sellers/step-3.jpeg",
    description: "If you've kept your home in showroom condition since you've lived in it, you're in the minority of homeowners. Once you price your home, it's time to start getting it ready to be shown to potential buyers. This includes getting rid of clutter, depersonalizing the space so that buyers can envision themselves in the space, making any small repairs, and doing a deep clean to make sure your home is in pristine condition.",
    layout: "straight"
  },
  {
    step: 4,
    title: "Develop a Marketing Strategy",
    image: "/images/sellers/step-4.jpeg",
    description: "We will develop a marketing strategy that is perfect for advertising your home. This involves listing the home and then driving the right people to that listing through social media campaigns, agent-to-agent referrals, traditional media, or SEO advertising. My team creates a marketing campaign that aims to get the most possible traffic to your listing in the first three weeks after becoming a client.",
    layout: "reverse"
  },
  {
    step: 5,
    title: "Evaluate Offers",
    image: "/images/sellers/step-5.jpeg",
    description: "Receiving an offer is an exciting part of the process, but it doesn't mean the journey is over. We will evaluate each offer and make sure the party making the offer is prequalified or pre-approved by a mortgage lender and that their offer is acceptable to you. If the offer is too low, you can make a counter-offer or offer other ways to bridge the gap, such as covering some or all of the closing costs, making repairs, adjusting the move-in date, or leaving some appliances or fixtures for the new buyer.",
    layout: "straight"
  },
  {
    step: 6,
    title: "Accept an Offer",
    image: "/images/sellers/step-6.jpeg",
    description: "Once we deem the offer is acceptable, we will review the proposed contract to make sure it's all in order and includes the necessary components such as deposit amount, down payment, financing, inspection rights and repair allowances, contingencies, settlement date, and a list of fees and who will pay them. When both parties have agreed to the term, a final contract will be prepared by your agent.",
    layout: "reverse"
  },
  {
    step: 7,
    title: "Get Ready to Close",
    image: "/images/sellers/step-7.jpeg",
    description: "You have accepted an offer and are now very close to the end of your selling journey. But first, you and the buyer must make a list of what needs to be done before closing. In some cases, your home may need to be formally inspected, surveyed, and appraised. In other cases, major or minor repairs will need to be made before the house can close. I will head up efforts to develop and execute this list, get each action item paid for by the correct party, and make sure everything is in order by the closing date. A few days before the closing date, we will call the company closing the transaction to make sure everything is ready to go. If you haven't done so already, you also need to make arrangements to move out of the home so the new buyer can take possession.",
    layout: "straight"
  },
  {
    step: 8,
    title: "Close",
    image: "/images/sellers/step-8.jpeg",
    description: "You've reached the last step in the seller's process. When you close on a home you are selling, you are legally transferring ownership of the property to the new buyer. We will meet with the company closing the transaction to sign the final paperwork and go over any issues that have not yet been taken care of. During this time, you can also make plans with your Realtor® to handle final details such as canceling utilities, cable, and lawn or trash services, changing the name on accounts that the new owner is retaining and ensuring the new owner has instructions for all appliances that will remain in the home.",
    layout: "reverse"
  }
]

export default function SellersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {/* Introduction Section */}
          <section className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center uppercase">
              A Step-by-Step First Time Seller&apos;s Guide
            </h2>
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-slate-700 leading-relaxed text-center">
                Putting your home on the market can be a stressful process, especially when you don&apos;t know what to expect. Fortunately, with the help of an experienced agent and this easy to follow guide, you can smoothly complete the process. Following these steps will help you prepare so you can get organized and sell your home for the best price possible.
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
              Congratulations!
            </h2>
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-slate-700 leading-relaxed text-center">
                Once you have sold your home, you&apos;re free to take the next step on your journey. Whether this is relocating to a new city, moving into a larger home, or downsizing and enjoying your life as empty-nesters, knowing all your selling responsibilities have been taken care of will help you achieve peace of mind for your new path.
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

