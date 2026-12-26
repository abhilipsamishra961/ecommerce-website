
import React from 'react'
import Navbar from './components/Navbar'
import FeaturedRooms from './components/FeaturedRooms'
import Facilities from './components/Facilities'
import FoodDining from './components/FoodDining'
import WhyChooseUs from './components/WhyChooseUs'
import GuestReviews from './components/GuestReviews'


function App() {
  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=2000')",
          }}
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">

          <p className="text-amber-300 uppercase tracking-[6px] text-sm mb-7">
            Welcome to Grand Horizon
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight mb-7">
            A Stay Beyond
            <br />
            <span className="italic text-amber-300">
              Expectation
            </span>
          </h1>

          <p className="text-gray-200 text-base md:text-xl max-w-2xl mx-auto leading-8 mb-10">
            Discover timeless comfort, beautiful spaces and exceptional
            hospitality. Your perfect getaway begins here.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <a
              href="#rooms"
              className="bg-amber-600 hover:bg-amber-700 text-white px-9 py-4 uppercase tracking-widest text-sm transition-all duration-300 hover:-translate-y-1"
            >
              Explore Rooms
            </a>

            <a
              href="#booking"
              className="border border-white hover:bg-white hover:text-blue-950 text-white px-9 py-4 uppercase tracking-widest text-sm transition-all duration-300 hover:-translate-y-1"
            >
              Book Your Stay
            </a>

          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2 animate-bounce"
        >
          <span className="text-xs tracking-[3px] uppercase">
            Scroll Down
          </span>
          <span className="text-2xl">↓</span>
        </a>
      </section>

      {/* BOOKING FORM */}
      <section id="booking" className="relative max-w-6xl mx-auto px-6 -mt-14 z-20">
        <div className="bg-white shadow-2xl p-8 rounded-xl grid grid-cols-1 md:grid-cols-4 gap-6">

          <div>
            <label className="block text-gray-700 font-semibold mb-3">
              Check In
            </label>
            <input
              type="date"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-3">
              Check Out
            </label>
            <input
              type="date"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-amber-600"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-3">
              Guests
            </label>
            <select className="w-full border border-gray-300 rounded-lg p-3 outline-none">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full bg-blue-950 hover:bg-amber-600 text-white rounded-lg p-3 font-semibold transition duration-300"
            >
              Check Availability
            </button>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

          <div className="relative group">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000"
              alt="Grand Horizon Hotel"
              className="w-full h-[450px] object-cover rounded-sm shadow-xl group-hover:scale-[1.02] transition duration-700"
            />

            <div className="absolute -bottom-6 -right-5 bg-amber-600 text-white p-7 hidden md:block">
              <p className="text-4xl font-serif">Luxury</p>
              <p className="text-sm tracking-widest mt-1">
                MEETS COMFORT
              </p>
            </div>
          </div>

          <div>
            <p className="text-amber-600 uppercase tracking-[4px] font-semibold text-sm mb-4">
              About Our Hotel
            </p>

            <h2 className="text-4xl md:text-5xl font-serif text-blue-950 leading-tight mb-7">
              A Beautiful Place
              <br />
              <span className="italic text-amber-600">
                To Stay & Relax
              </span>
            </h2>

            <p className="text-gray-500 leading-8 mb-5">
              Welcome to Grand Horizon Hotel, where elegance meets
              exceptional hospitality. We offer beautiful rooms,
              premium facilities and a peaceful atmosphere.
            </p>

            <p className="text-gray-500 leading-8 mb-8">
              Whether you are travelling for business or leisure,
              our hotel provides the perfect setting for a memorable stay.
            </p>

            <a
              href="#rooms"
              className="inline-flex items-center gap-3 border-b-2 border-amber-600 text-blue-950 pb-2 font-semibold hover:text-amber-600 transition"
            >
              Discover More <span>→</span>
            </a>
          </div>

        </div>
      </section>

      {/* FEATURED ROOMS */}
      <FeaturedRooms />
      <Facilities />

<FoodDining />
{/* WHY CHOOSE US & STATISTICS */}
<WhyChooseUs />
{/* GUEST REVIEWS */}
<GuestReviews />

      {/* MORE SECTIONS WILL BE ADDED HERE */}

    </div>
  )
}

export default App
