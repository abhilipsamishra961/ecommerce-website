import { Link } from 'react-router-dom'
import { categories } from '../../data/categories.js'

export default function CategorySection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14" aria-labelledby="category-title">
      <div className="mb-7">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">
          Find your style
        </p>
        <h2 id="category-title" className="m-0 font-serif text-3xl font-medium text-[#171714]">
          Shop by category
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {categories.map((category, index) => (
          <Link
            className="group relative flex min-h-44 flex-col justify-between overflow-hidden p-5 no-underline md:min-h-64 md:p-6"
            key={category.id}
            to={`/shop?category=${encodeURIComponent(category.name)}`}
            aria-label={`Shop ${category.name}`}
          >
            <img
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              src={category.image}
              alt={`${category.name} collection`}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/35" />
            <span className="relative z-10 text-xs tracking-[.14em] text-white">
              0{index + 1}
            </span>
            <h3 className="relative z-10 m-0 font-serif text-xl font-medium text-white md:text-2xl">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  )
}
