import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA'

export const metadata: Metadata = {
  title: 'Client Testimonials | The Abbas Team',
  description: 'Read what our satisfied clients have to say about their experience with The Abbas Team. Real testimonials from real estate buyers and sellers.',
  openGraph: {
    title: 'Client Testimonials | The Abbas Team',
    description: 'Read what our satisfied clients have to say about their experience with The Abbas Team.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Testimonials | The Abbas Team',
    description: 'Read what our satisfied clients have to say about their experience with The Abbas Team.',
  },
}

interface Testimonial {
  id: number
  quote: string
  author: string
  role?: string
  rating: number
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      quote: "Haider did an excellent job of negotiating an above-asking price on my home along with contingencies that met all my needs. He was always available to answer any of my questions.",
      author: "SELLER",
      rating: 5,
    },
    {
      id: 2,
      quote: "I'm so glad I found a great Realtor® (Haider) to help with my first home purchase. The entire process was very easy! He is friendly, professional, and proficient at what he does. Most of all I trusted him to go! No stress about home purchasing. I would highly recommend him!",
      author: "CATHY T.",
      rating: 5,
    },
    {
      id: 3,
      quote: "There aren't enough words to adequately express how wonderful Haider and his team is. From the first meeting to the closing of our home, he's been outstanding! I'm so blessed to have met and worked with him. Please, do yourself a favor and hire him for your Realtor® needs!",
      author: "SABRINA H.",
      rating: 5,
    },
    {
      id: 4,
      quote: "We were neighbors with Haider for 22 years. He was always very friendly and considerate. He sold our house for us. He was very professional and efficient in all of the selling processes. He made selling our house easy for us. He walked us through all of the selling processes.",
      author: "SHABEL",
      rating: 5,
    },
    {
      id: 5,
      quote: "Haider was amazingly supportive from start to finish in the selling process. He was always easy to get ahold of and shared his vast knowledge of the process, making sure we were able to get the very best for the sale of our home. Thanks so much!!!",
      author: "KIM B.",
      rating: 5,
    },
    {
      id: 6,
      quote: "Our experience with Haider and his team was simply amazing. As a previous residential mortgage professional, I've had plenty of interactions with real estate agents, but fewer with true real estate experts. I can confidently say that this experience was as good as it gets!",
      author: "SELINA K.",
      rating: 5,
    },
    {
      id: 7,
      quote: "Haider and his team went above and beyond for me. From working out all the details, to double and triple checking that I was happy at every step along the way. I could not recommend The Abbas Team enough.",
      author: "MICHAEL M.",
      rating: 5,
    },
    {
      id: 8,
      quote: "Haider was assisting us through our first home buying process. He was awesome!! A pleasure to work with, and gained our trust. He is very knowledgeable and took us through the process making us feel comfortable and assured. Answered any questions we had and made us really feel like he was looking out for us! Highly recommend.",
      author: "COURTNEY S.",
      rating: 5,
    },
    {
      id: 9,
      quote: "I've been teasing Haider with the sale of my house for a long time. I was FINALLY ready to sell. He did such an excellent job. By the time the house finally went on the market officially, it was under contract within 24 hrs. I trust him completely. 5 ⭐️ ⭐️ ⭐️ ⭐️ ⭐️!",
      author: "SUSAN M.",
      rating: 5,
    },
    {
      id: 10,
      quote: "Haider was fantastic to work with. Answered all our initial questions, great communication throughout the process, and we had a contract for well over our asking price on Day 1, choosing from 4 offers. I can't recommend him higher.",
      author: "BRYAN W.",
      rating: 5,
    },
    {
      id: 11,
      quote: "Working with Haider has been an absolute joy. He was great to work with- great communication, super helpful and always available to meet our needs. From initial recommendations to closing. Can't recommend him highly enough!",
      author: "DANIELLE B.",
      rating: 5,
    },
    {
      id: 12,
      quote: "Working with Haider throughout the entire process of selling our home was effortless from start to finish. My wife and I were recommended his services by a friend, and we were so pleased with our decision. We look forward to working with him in the future!",
      author: "MATT S.",
      rating: 5,
    },
  ]

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${
              i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 border-t border-gray-200">
        <div className="pt-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 uppercase">
              Client Testimonials
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              See what our clients have to say about their experience with The Abbas Team
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Star Rating */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Quote */}
                <blockquote className="text-slate-700 leading-relaxed mb-6 text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="pt-4 border-t border-slate-100">
                  <cite className="not-italic font-semibold text-slate-900">
                    {testimonial.author}
                  </cite>
                  {testimonial.role && (
                    <p className="text-sm text-slate-500 mt-1">{testimonial.role}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

