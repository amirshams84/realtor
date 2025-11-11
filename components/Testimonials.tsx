'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Testimonial {
  id: number
  quote: string
  author: string
  rating: number
}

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
    quote: "Our experience with Haider and his team was simply amazing. As a previous residential mortgage professional (as well as buying/selling many homes), I've had plenty of interactions with real estate agents, but fewer with true real estate experts. I can confidently say that this experience was as good as it gets!",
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
    quote: "Haider was assisting us through our first home buying process. It took me a little time to get my review posted because of settling into our new home but he was awesome!! A pleasure to work with, and gained our trust. He is very knowledgeable and took us through the process making us feel comfortable and assured. Answered any questions we had and made us really feel like he was looking out for us! Highly recommend.",
    author: "COURTNEY S.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    )
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section
      id="section5-testimonials"
      className="relative py-20 md:py-32 bg-gradient-to-b from-teal-50 via-emerald-50 to-teal-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 uppercase">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Hear directly from the clients who have experienced our 5-star service.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white border border-slate-200 shadow-lg p-8 md:p-12 rounded-lg">
            {/* Star Rating */}
            <div className="flex items-center justify-center mb-6">
              {Array.from({ length: 5 }, (_, i) => (
                <svg 
                  key={i} 
                  className="w-6 h-6 text-yellow-400" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.929 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-xl md:text-2xl text-slate-700 leading-relaxed mb-8 text-center italic">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="text-center pt-6 border-t border-slate-200">
              <cite className="not-italic font-bold text-slate-900 text-lg">
                &mdash; {currentTestimonial.author}
              </cite>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrevious}
              className="p-3 border border-slate-300 hover:bg-slate-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 transition-all ${
                    index === currentIndex 
                      ? 'bg-teal-600 w-8' 
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="p-3 border border-slate-300 hover:bg-slate-50 transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* View All Link */}
          <div className="text-center mt-8">
            <Link
              href="/testimonials"
              className="inline-block text-teal-600 hover:text-teal-700 font-semibold transition-colors"
            >
              View All Testimonials →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

