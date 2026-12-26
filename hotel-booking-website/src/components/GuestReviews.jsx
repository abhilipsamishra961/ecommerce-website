
import React, { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Rahul Sharma',
    location: 'New Delhi, India',
    rating: 5,
    review: 'Amazing hotel experience! Beautiful rooms, delicious food and excellent hospitality. I really enjoyed my stay.'
  },
  {
    name: 'Priya Das',
    location: 'Bhubaneswar, India',
    rating: 5,
    review: 'The hotel atmosphere was peaceful and luxurious. The staff were very friendly and helpful throughout our stay.'
  },
  {
    name: 'Ananya Patel',
    location: 'Mumbai, India',
    rating: 4,
    review: 'Wonderful experience with comfortable rooms and great dining facilities. I would love to visit again.'
  }
]

function GuestReviews() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length)
  }

  const previousReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  const review = reviews[activeIndex]

  return (
    <section id="reviews" className="py-24 px-6 bg-[#F7F5F0]">
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-amber-600 uppercase tracking-[5px] text-sm font-semibold mb-4">
          Guest Experiences
        </p>

        <h2 className="text-4xl md:text-6xl font-serif text-blue-950 mb-5">
          What Our Guests Say
        </h2>

        <p className="text-gray-500 mb-14">
          Discover the experiences of guests who have stayed with us.
        </p>

        <div className="bg-white p-8 md:p-14 shadow-xl relative min-h-[390px] flex flex-col justify-center">

          <Quote size={42} className="text-amber-500 mx-auto mb-7" />

          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                size={20}
                fill={i < review.rating ? 'currentColor' : 'none'}
                className={i < review.rating ? 'text-amber-500' : 'text-gray-300'}
              />
            ))}
          </div>

          <p className="text-gray-600 text-lg md:text-xl leading-9 italic mb-8">
            "{review.review}"
          </p>

          <h3 className="text-xl font-serif text-blue-950">
            {review.name}
          </h3>

          <p className="text-gray-400 text-sm mt-2">
            {review.location}
          </p>

          <div className="flex justify-center gap-4 mt-9">
            <button
              onClick={previousReview}
              aria-label="Previous review"
              className="w-12 h-12 border border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white flex items-center justify-center transition duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextReview}
              aria-label="Next review"
              className="w-12 h-12 border border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white flex items-center justify-center transition duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>

        </div>

        <div className="flex justify-center gap-2 mt-7">
          {reviews.map((item, index) => (
            <button
              key={item.name}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show review ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'w-8 bg-amber-600'
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default GuestReviews
