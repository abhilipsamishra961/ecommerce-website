
import React, { useEffect, useState } from 'react'
import {
  Award,
  Heart,
  ShieldCheck,
  Headset,
  Star,
  Users,
  BedDouble,
  CalendarDays
} from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Luxury Experience',
    description: 'Enjoy elegant interiors, premium facilities and exceptional comfort.'
  },
  {
    icon: Heart,
    title: 'Personalized Service',
    description: 'We make every guest feel special with warm hospitality.'
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Secure Stay',
    description: 'Your comfort, privacy and safety are always our priority.'
  },
  {
    icon: Headset,
    title: '24/7 Guest Support',
    description: 'Our hospitality team is always available to assist you.'
  }
]

const statistics = [
  { icon: Users, value: 2500, label: 'Happy Guests', suffix: '+' },
  { icon: BedDouble, value: 45, label: 'Luxury Rooms', suffix: '+' },
  { icon: Star, value: 4.9, label: 'Guest Rating', suffix: '/5' },
  { icon: CalendarDays, value: 10, label: 'Years Experience', suffix: '+' }
]

function AnimatedNumber({ value, suffix }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1600
    const steps = 50
    const increment = value / steps

    const timer = setInterval(() => {
      start += increment

      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return (
    <span>
      {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  )
}

function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white">

      {/* WHY CHOOSE US */}
      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <p className="text-amber-600 uppercase tracking-[5px] text-sm font-semibold mb-4">
              The Grand Horizon Difference
            </p>

            <h2 className="text-4xl md:text-6xl font-serif text-blue-950 mb-5">
              Why Choose Us?
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto leading-8">
              More than just a place to stay, we create beautiful
              experiences with comfort, care and hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="group text-center p-8 border border-gray-200 hover:border-amber-500 hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#F7F5F0] text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                    <Icon size={30} strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-serif text-blue-950 mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-7">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </div>

      {/* STATISTICS */}
      <div className="bg-[#172E3A] py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-amber-400 uppercase tracking-[5px] text-sm mb-4">
              Our Achievements
            </p>

            <h2 className="text-3xl md:text-5xl font-serif text-white">
              Creating Memories That Last
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {statistics.map((stat) => {
              const Icon = stat.icon

              return (
                <div key={stat.label} className="text-center group">
                  <Icon
                    size={34}
                    className="text-amber-400 mx-auto mb-5 group-hover:scale-125 transition-transform duration-500"
                    strokeWidth={1.5}
                  />

                  <h3 className="text-3xl md:text-5xl font-serif text-white mb-3">
                    <AnimatedNumber
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </h3>

                  <p className="text-gray-300 text-sm tracking-wider">
                    {stat.label}
                  </p>

                  <div className="w-10 h-[2px] bg-amber-500 mx-auto mt-5 group-hover:w-20 transition-all duration-500" />
                </div>
              )
            })}
          </div>

        </div>
      </div>

    </section>
  )
}

export default WhyChooseUs
