'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'
import Image from 'next/image'
import Link from 'next/link'

const steps = [
  {
    step: 1,
    title: "Research",
    image: "/images/buyers/step-3.jpeg",
    description: "Do you already know where you want to buy? If you want a condo, townhome, or single-family home? Which features do you like and dislike? What's available on the market now? If you answered no to any of these questions, now is the time to start researching. In addition to looking for homes that interest you, also take note of any changes in asking prices. This could give you valuable insight into housing trends in specific neighborhoods and help you when the time comes to make an offer.",
    layout: "straight"
  },
  {
    step: 2,
    title: "Decide on Your Budget",
    image: "/images/buyers/step-2.jpeg",
    description: "Notice we said to decide on your budget—not determine how much the mortgage company will give you. In many cases, a mortgage company will pre-approve you for more than you're comfortable spending, which is why you need to determine the monthly payment you feel comfortable with before talking to a lender. This likely includes doing a full household budget and taking into consideration what changes other than a mortgage payment will occur once you move into your new home. If you've lived in an apartment or with roommates, you may overlook new expenses like garbage, water, or HOA fees that could easily blow your budget.",
    layout: "reverse"
  },
  {
    step: 3,
    title: "Get Prequalified",
    image: "/images/buyers/step-1.jpeg",
    description: "Just because you think you can afford a certain payment every month doesn't mean the mortgage company will agree. Just as they may approve you for too large of an amount, they may also approve you for a lesser amount or deny you a mortgage altogether. Lack of time at a job, insufficient credit, past bankruptcies, or other financial issues can cause major problems when trying to secure a mortgage. Before you get your heart set on a home, talk to a mortgage professional to find out what amount you can qualify for. This will also be an advantage when you make an offer on a home, as some sellers won't entertain offers from those who aren't already prequalified for a loan.",
    layout: "straight"
  },
  {
    step: 4,
    title: "Choose a Real Estate Agent",
    image: "/images/buyers/step-4.jpeg",
    description: "Can you shop for, look at, and ultimately make an offer on a home without a real estate agent? Technically yes, but why would you when it costs you nothing for an agent like me to take much of the stress off your shoulders? Not only will we help identify properties you might be interested in, arrange showings, and ultimately handle the offer process, but we also have knowledge of the market that you don't possess. We may be able to steer you away from certain homes or neighborhoods, suggest hidden gems, or give you pointers that will help you find your dream home for the right price.",
    layout: "reverse"
  },
  {
    step: 5,
    title: "Find the Right Home",
    image: "/images/buyers/step-5.jpeg",
    description: "This should be the most enjoyable step of the entire process (other than moving in!). We will arrange showings of homes you're interested in that are within your price range. Take notes about what you like and don't like, and make sure to pay attention to details. Turn light switches on and off, open and close doors, and run the faucets in various rooms. Don't limit your inspection to the home itself. Make sure to take time to explore the neighborhood and keep an eye on traffic at certain times of the day, the parking situation, and how close it is to necessities like schools and grocery stores.",
    layout: "straight"
  },
  {
    step: 6,
    title: "Make an Offer",
    image: "/images/buyers/step-6.jpeg",
    description: "Once you have selected the perfect home, work with your agent to craft a fair offer based on the value of comparable homes on the market. Depending on what the home is listed at and whether the current environment is a buyer's or seller's market, your offer may be below, at, or even above the asking price. We will be able to help you negotiate if you receive a counteroffer and reach an agreement. At this point, the house will go into escrow.",
    layout: "reverse"
  },
  {
    step: 7,
    title: "Have the Home Inspected",
    image: "/images/buyers/step-7.jpeg",
    description: "In most cases, your offer will be contingent on having the home inspected to ensure there is no major structural damage or large repairs needed. We can help you arrange this, and you can schedule it within days of making an offer. If there are no major issues, the process goes to step eight. If there is, you can renegotiate your offer based on what needs to be fixed, or you can withdraw it.",
    layout: "straight"
  },
  {
    step: 8,
    title: "Select Your Loan",
    image: "/images/buyers/step-8.jpeg",
    description: "Now is the time to go back to the mortgage lender who pre-approved or pre-qualified you and choose your mortgage. You will be presented with various options based on your unique financial situation, including fixed-rate, variable-rate, 15-year, 30-year, or special programs such as VA loans or FHA loans. Work with your mortgage lender to select the option you feel the most comfortable with.",
    layout: "reverse"
  },
  {
    step: 9,
    title: "Get a Home Appraisal",
    image: "/images/buyers/step-9.jpeg",
    description: "Your lender will have your new home appraised so they have their independent value of it. The appraisal is to ensure that all parties involved are paying a fair price for the house.",
    layout: "straight"
  },
  {
    step: 10,
    title: "Finish Paperwork",
    image: "/images/buyers/step-10.jpeg",
    description: "No one looks forward to all the paperwork involved in buying a home, but it's a necessary part of the process. Fortunately, everything will be arranged by your lender and title company and, when you're finished, you'll know you are the legal owner of your new home.",
    layout: "reverse"
  }
]

export default function BuyersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {/* Introduction Section */}
          <section className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 text-center uppercase">
              A Step-by-Step First Time Buyer&apos;s Guide
            </h2>
            <div className="max-w-2xl mx-auto">
              <p className="text-lg text-slate-700 leading-relaxed text-center">
                Buying a home is one of the most exciting milestones of your life. To prepare yourself for this moment, you need to know what to expect during the process. This step-by-step first time buyer&apos;s guide created by your agent will help reduce the stress of buying a home and help you enjoy the journey as much as possible.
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
                After signing the final paperwork to complete the purchase, you are now the owner of a new house. It may take a few days for your loan to be funded once the paperwork has been returned to the lender, but once that check is delivered to the seller, you&apos;ll be all set to move into the home of your dreams.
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

