import { products } from '../../data/products.js'
import ProductCard from '../products/ProductCard.jsx'

export default function FeaturedProducts() {
  const featuredProducts = products.slice(0, 4)

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-4" aria-labelledby="featured-title">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">
            Handpicked for you
          </p>
          <h2 id="featured-title" className="m-0 font-serif text-3xl font-medium text-[#171714] sm:text-4xl">
            Featured products
          </h2>
        </div>
        <a className="text-sm font-medium text-[#171714] underline decoration-[#a5a88f] underline-offset-4" href="/shop">
          View all
        </a>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
