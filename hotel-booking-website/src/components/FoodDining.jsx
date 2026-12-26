
import React, { useState } from 'react'
import { X, ArrowUpRight, Utensils } from 'lucide-react'

const diningOptions = [
  {
    id: 1,
    name: 'Breakfast',
    subtitle: 'A Fresh Start',
    time: '7:00 AM – 10:30 AM',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1000',
    description: 'Begin your morning with fresh fruits, bakery items, hot beverages and a delicious breakfast selection.',
    menu: ['Fresh Fruits & Juices', 'Pancakes & Waffles', 'Continental Breakfast', 'Tea & Coffee']
  },
  {
    id: 2,
    name: 'Lunch',
    subtitle: 'Taste & Enjoy',
    time: '12:00 PM – 3:00 PM',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1000',
    description: 'Enjoy a wonderful lunch experience with fresh ingredients and delicious dishes.',
    menu: ['Indian Thali', 'Fresh Salads', 'Paneer Special', 'Rice & Biryani']
  },
  {
    id: 3,
    name: 'Dinner',
    subtitle: 'An Evening Delight',
    time: '7:00 PM – 10:30 PM',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000',
    description: 'End your day with a relaxing dinner and an unforgettable dining experience.',
    menu: ['Chef Special Curry', 'Grilled Specialities', 'Indian & Continental', 'Desserts']
  }
]

function FoodDining() {
  const [selectedMeal, setSelectedMeal] = useState(null)

  return (
    <section id="food" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-amber-600 uppercase tracking-[5px] text-sm font-semibold mb-4">
            A Culinary Experience
          </p>

          <h2 className="text-4xl md:text-6xl font-serif text-blue-950 mb-5">
            Food & Dining
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto leading-8">
            Experience delightful flavours, carefully prepared dishes
            and memorable dining moments at Grand Horizon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {diningOptions.map((meal) => (
            <div
              key={meal.id}
              className="group overflow-hidden bg-[#F7F5F0] hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative overflow-hidden">
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition duration-500" />

                <span className="absolute bottom-5 left-5 text-white text-2xl font-serif">
                  {meal.name}
                </span>
              </div>

              <div className="p-7">
                <p className="text-amber-600 uppercase tracking-widest text-xs font-semibold mb-3">
                  {meal.subtitle}
                </p>

                <h3 className="text-2xl font-serif text-blue-950 mb-3">
                  {meal.name} Experience
                </h3>

                <p className="text-gray-500 text-sm leading-7 mb-5">
                  {meal.description}
                </p>

                <p className="text-gray-600 text-sm mb-6">
                  <span className="font-semibold">Timing:</span> {meal.time}
                </p>

                <button
                  onClick={() => setSelectedMeal(meal)}
                  className="flex items-center gap-3 text-blue-950 font-semibold border-b border-amber-600 pb-2 hover:text-amber-600 transition"
                >
                  View Menu
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* MENU POPUP */}
      {selectedMeal && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-5"
          onClick={() => setSelectedMeal(null)}
        >
          <div
            className="relative bg-white max-w-md w-full p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMeal(null)}
              className="absolute top-5 right-5 text-gray-500 hover:text-amber-600"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            <Utensils size={32} className="text-amber-600 mb-5" />

            <p className="text-amber-600 uppercase tracking-widest text-xs mb-3">
              Grand Horizon Restaurant
            </p>

            <h3 className="text-3xl font-serif text-blue-950 mb-2">
              {selectedMeal.name} Menu
            </h3>

            <p className="text-gray-500 text-sm mb-6">
              {selectedMeal.time}
            </p>

            <div className="space-y-4">
              {selectedMeal.menu.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-b border-gray-200 pb-3"
                >
                  <span className="text-gray-700">{item}</span>
                  <span className="text-amber-600">✦</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedMeal(null)}
              className="w-full bg-blue-950 hover:bg-amber-600 text-white py-3 mt-8 transition duration-300"
            >
              Close Menu
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default FoodDining
