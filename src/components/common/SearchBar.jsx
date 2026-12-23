import { useState } from 'react'
import { products } from '../../data/products.js'
import { formatPrice } from '../../utils/formatPrice.js'

function SearchBar() {
  const [searchQuery, setSearchQuery] = useState(
    () => new URLSearchParams(window.location.search).get('search') || '',
  )
  const [isFocused, setIsFocused] = useState(false)
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const matchingProducts = normalizedQuery
    ? products.filter((product) => (
      `${product.name} ${product.category}`.toLowerCase().includes(normalizedQuery)
    )).slice(0, 5)
    : []

  return (
    <form
      className="relative z-[60] flex h-10 w-full max-w-[250px] flex-1 items-center gap-2 border border-[#deded7] bg-[#f7f7f3] px-3 text-[#77796f] focus-within:border-[#77796f] max-[760px]:order-last max-[760px]:max-w-none max-[760px]:basis-full"
      action="/shop"
      method="get"
      role="search"
    >
      <input
        className="min-w-0 flex-1 bg-transparent text-sm text-[#171714] outline-none placeholder:text-[#77796f]"
        type="search"
        name="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Search products"
        aria-label="Search products"
        autoComplete="off"
      />
      <button className="grid h-8 w-8 shrink-0 place-items-center" type="submit" aria-label="Submit search">
        <svg
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>
      </button>
      {isFocused && normalizedQuery && (
        <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden border border-[#e8e8e3] bg-white text-[#171714] shadow-xl">
          {matchingProducts.length ? matchingProducts.map((product) => (
            <a
              className="flex items-center gap-3 border-b border-[#f0f0eb] p-3 no-underline transition-colors last:border-b-0 hover:bg-[#f7f7f3]"
              href={`/shop?search=${encodeURIComponent(product.name)}`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setIsFocused(false)}
              key={product.id}
            >
              <img className="h-12 w-10 shrink-0 object-cover" src={product.image} alt="" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-medium">{product.name}</span>
                <span className="mt-1 block text-[10px] text-[#77796f]">{product.category}</span>
              </span>
              <span className="shrink-0 text-xs">{formatPrice(product.price)}</span>
            </a>
          )) : (
            <p className="m-0 px-4 py-3 text-sm text-[#77796f]">No matching products.</p>
          )}
        </div>
      )}
    </form>
  )
}

export default SearchBar
