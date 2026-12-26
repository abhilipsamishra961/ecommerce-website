
import React from 'react'
import {
  Waves,
  Dumbbell,
  Wifi,
  Utensils,
  Car,
  ConciergeBell,
  Sparkles,
  Coffee
} from 'lucide-react'

const facilities = [
  {
    icon: Waves,
    title: 'Swimming Pool',
    description: 'Relax and refresh yourself in our beautiful swimming pool.',
  },
  {
    icon: Utensils,
    title: 'Restaurant',
    description: 'Enjoy delicious meals prepared by our expert chefs.',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Center',
    description: 'Stay active with our modern fitness equipment.',
  },
  {
    icon: Wifi,
    title: 'Free Wi-Fi',
    description: 'Stay connected with complimentary high-speed internet.',
  },
  {
    icon: Car,
    title: 'Free Parking',
    description: 'Convenient and secure parking for our guests.',
  },
  {
    icon: ConciergeBell,
    title: 'Room Service',
    description: 'Enjoy comfortable service whenever you need it.',
  },
  {
    icon: Sparkles,
    title: 'Spa & Wellness',
    description: 'Relax your mind and body with our wellness services.',
  },
  {
    icon: Coffee,
    title: 'Breakfast',
    description: 'Start your day with a delicious breakfast experience.',
  },
]

function Facilities() {
  return (
    <section id="facilities" className="py-24 px-6 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-amber-600 uppercase tracking-[5px] text-sm font-semibold mb-4">
            Experience More
          </p>

          <h2 className="text-4xl md:text-6xl font-serif text-blue-950 mb-5">
            Hotel Facilities
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto leading-8">
            Everything you need for a relaxing and memorable stay.
            Discover our carefully selected hotel facilities and services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="group bg-white p-8 text-center border border-gray-100 hover:border-amber-500 hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F7F5F0] text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white group-hover:rotate-12 transition-all duration-500">
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <h3 className="text-xl font-serif text-blue-950 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-7">
                  {item.description}
                </p>

                <div className="w-10 h-[2px] bg-amber-600 mx-auto mt-6 group-hover:w-20 transition-all duration-500" />
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Facilities
