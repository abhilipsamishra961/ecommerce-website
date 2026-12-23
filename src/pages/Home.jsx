import CategorySection from '../components/home/CategorySection.jsx'
import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import Hero from '../components/home/Hero.jsx'
import Newsletter from '../components/home/Newsletter.jsx'
import OfferBanner from '../components/home/OfferBanner.jsx'

function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <FeaturedProducts />
      <OfferBanner />
      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-16" aria-labelledby="benefits-title">
        <div className="mb-8 text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">The VERA promise</p>
          <h2 id="benefits-title" className="m-0 font-serif text-3xl font-medium text-[#171714] sm:text-4xl">
            A better way to shop
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <article className="flex items-start gap-4 bg-white p-6 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e9e8df] text-lg" aria-hidden="true">↗</span>
            <div>
              <h3 className="mb-1 mt-1 text-sm font-semibold text-[#171714]">Free shipping</h3>
              <p className="m-0 text-sm leading-6 text-[#77796f]">Complimentary delivery on orders over ₹2,500.</p>
            </div>
          </article>
          <article className="flex items-start gap-4 bg-white p-6 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e9e8df] text-lg" aria-hidden="true">↺</span>
            <div>
              <h3 className="mb-1 mt-1 text-sm font-semibold text-[#171714]">Easy returns</h3>
              <p className="m-0 text-sm leading-6 text-[#77796f]">Take your time with a simple 30-day return window.</p>
            </div>
          </article>
          <article className="flex items-start gap-4 bg-white p-6 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e9e8df] text-lg" aria-hidden="true">✓</span>
            <div>
              <h3 className="mb-1 mt-1 text-sm font-semibold text-[#171714]">Secure payments</h3>
              <p className="m-0 text-sm leading-6 text-[#77796f]">Your checkout details stay protected.</p>
            </div>
          </article>
        </div>
      </section>
      <Newsletter />
    </main>
  )
}

export default Home
