import { useEffect, useMemo, useState } from 'react'
import { products } from '../data/products.js'
import ProductGrid from '../components/products/ProductGrid.jsx'
import ProductFilter from '../components/products/ProductFilter.jsx'
import ProductSort from '../components/products/ProductSort.jsx'

function Shop() {
  const readFilters = () => {
    const searchParams = new URLSearchParams(window.location.search)
    const requestedSort = searchParams.get('sort') || 'featured'
    return {
      searchQuery: searchParams.get('search')?.trim() || '',
      category: searchParams.get('category')?.trim() || '',
      priceRange: searchParams.get('price') || '',
      sortBy: ['featured', 'price-asc', 'price-desc', 'name-asc'].includes(requestedSort)
        ? requestedSort
        : 'featured',
    }
  }

  const [filters, setFilters] = useState(readFilters)

  useEffect(() => {
    const handlePopState = () => setFilters(readFilters())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.searchQuery) params.set('search', filters.searchQuery)
    if (filters.category) params.set('category', filters.category)
    if (filters.priceRange) params.set('price', filters.priceRange)
    if (filters.sortBy !== 'featured') params.set('sort', filters.sortBy)
    const query = params.toString()
    window.history.replaceState({}, '', `/shop${query ? `?${query}` : ''}`)
  }, [filters])

  const { searchQuery, category, priceRange, sortBy } = filters
  const matchingProducts = useMemo(() => {
    const normalizedSearch = searchQuery.toLowerCase()
    const matching = products.filter((product) => {
      const searchableText = `${product.name} ${product.category}`.toLowerCase()
      const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch)
      const matchesCategory = !category || product.category.toLowerCase() === category.toLowerCase()
      const matchesPrice = !priceRange
        || (priceRange === 'under-2500' && product.price < 2500)
        || (priceRange === '2500-5000' && product.price >= 2500 && product.price <= 5000)
        || (priceRange === 'above-5000' && product.price > 5000)
      return matchesSearch && matchesCategory && matchesPrice
    })

    if (sortBy === 'price-asc') matching.sort((first, second) => first.price - second.price)
    if (sortBy === 'price-desc') matching.sort((first, second) => second.price - first.price)
    if (sortBy === 'name-asc') matching.sort((first, second) => first.name.localeCompare(second.name))
    return matching
  }, [searchQuery, category, priceRange, sortBy])

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function clearFilters() {
    setFilters((current) => ({ ...current, category: '', priceRange: '' }))
  }

  function clearAll() {
    setFilters({ searchQuery: '', category: '', priceRange: '', sortBy: 'featured' })
  }

  function goBack() {
    if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
      window.history.back()
      return
    }

    window.location.assign('/')
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-12">
      <div className="relative mb-8">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">
          VERA collection
        </p>
        <button
          className="mb-3 grid h-10 w-10 place-items-center border border-[#deded7] bg-white text-[#171714] transition-colors hover:bg-[#e9e8df] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171714] lg:absolute lg:right-full lg:top-7 lg:mb-0 lg:mr-6"
          type="button"
          onClick={goBack}
          aria-label="Go back"
          title="Go back"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
        </button>
        <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">
          {searchQuery
            ? `Search results for "${searchQuery}"`
            : category
              ? `${category} products`
              : 'Shop all'}
        </h1>
      </div>
      <div className="mb-8 grid gap-4 border-y border-[#e8e8e3] py-5">
        <div className="flex flex-wrap items-end gap-4">
          <ProductFilter
            category={category}
            priceRange={priceRange}
            onCategoryChange={(value) => updateFilter('category', value)}
            onPriceRangeChange={(value) => updateFilter('priceRange', value)}
            onClear={clearFilters}
          />
          <ProductSort sortBy={sortBy} onSortChange={(value) => updateFilter('sortBy', value)} />
        </div>
      </div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="m-0 text-sm text-[#77796f]" aria-live="polite">
          {matchingProducts.length} {matchingProducts.length === 1 ? 'product' : 'products'}
        </p>
        {(searchQuery || category || priceRange || sortBy !== 'featured') && (
          <button
            className="text-sm text-[#77796f] underline underline-offset-4 hover:text-[#171714]"
            type="button"
            onClick={clearAll}
          >
            Reset all
          </button>
        )}
      </div>
      {matchingProducts.length > 0 ? (
        <ProductGrid items={matchingProducts} />
      ) : (
        <p className="py-10 text-[#77796f]">No products found. Try another search.</p>
      )}
    </main>
  )
}

export default Shop
