
import React from 'react'
import { ArrowRight, Star, Users, BedDouble } from 'lucide-react'

const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    price: '₹3,500',
    rating: '4.8',
    guests: '2 Guests',
    beds: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900',
    description: 'A beautiful and comfortable room with modern interiors.'
  },
  {
    id: 2,
    name: 'Luxury Suite',
    price: '₹5,500',
    rating: '4.9',
    guests: '3 Guests',
    beds: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900',
    description: 'Enjoy a premium stay with elegant design and luxury comfort.'
  },
  {
    id: 3,
    name: 'Premium Room',
    price: '₹4,500',
    rating: '4.7',
    guests: '2 Guests',
    beds: '1 Queen Bed',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=900',
    description: 'Relax in a stylish room with excellent hotel facilities.'
  }
]

function FeaturedRooms() {
  const handleBooking = (roomName) => {
    alert(`You selected ${roomName}. Booking feature coming soon!`)
  }

  return (
    <section id="rooms" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-amber-600 uppercase tracking-[4px] font-semibold text-sm mb-3">
            Our Accommodation
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-5">
            Explore Our Luxury Rooms
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto leading-7">
            Discover elegant rooms designed to provide you with
            comfort, relaxation and an unforgettable experience.
          </p>
        </div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group"
            >
              {/* Room Image */}
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <span className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-2 rounded-full text-sm">
                  Popular
                </span>
              </div>

              {/* Room Details */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-2xl font-bold text-blue-950">
                    {room.name}
                  </h3>

                  <span className="flex items-center gap-1 text-amber-500">
                    <Star size={17} fill="currentColor" />
                    {room.rating}
                  </span>
                </div>

                <p className="text-gray-500 text-sm leading-6 mb-5">
                  {room.description}
                </p>

                <div className="flex gap-5 text-gray-500 text-sm mb-6">
                  <span className="flex items-center gap-2">
                    <Users size={17} />
                    {room.guests}
                  </span>

                  <span className="flex items-center gap-2">
                    <BedDouble size={17} />
                    {room.beds}
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-5 flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-blue-950">
                      {room.price}
                    </span>
                    <p className="text-gray-400 text-xs">Per Night</p>
                  </div>

                  <button
                    onClick={() => handleBooking(room.name)}
                    className="flex items-center gap-2 bg-blue-950 hover:bg-amber-600 text-white px-5 py-3 rounded-lg transition-all duration-300"
                  >
                    Book Now
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturedRooms
