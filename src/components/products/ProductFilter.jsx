export default function ProductFilter({
  category = '',
  priceRange = '',
  onCategoryChange,
  onPriceRangeChange,
  onClear,
}) {
  return (
    <div className="flex flex-wrap items-end gap-4">
      <label className="grid gap-2 text-xs font-medium text-[#77796f]" htmlFor="category-filter">
        Category
        <select
          id="category-filter"
          className="h-10 min-w-40 border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none focus:border-[#77796f]"
          name="category"
          value={category}
          onChange={(event) => onCategoryChange?.(event.target.value)}
        >
          <option value="">All categories</option>
          <option value="Women">Women</option>
          <option value="Dresses">Dresses</option>
          <option value="Men">Men</option>
          <option value="Accessories">Accessories</option>
          <option value="Shoes">Shoes</option>
        </select>
      </label>
      <label className="grid gap-2 text-xs font-medium text-[#77796f]" htmlFor="price-filter">
        Price
        <select
          id="price-filter"
          className="h-10 min-w-40 border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none focus:border-[#77796f]"
          name="price"
          value={priceRange}
          onChange={(event) => onPriceRangeChange?.(event.target.value)}
        >
          <option value="">Any price</option>
          <option value="under-2500">Under ₹2,500</option>
          <option value="2500-5000">₹2,500–₹5,000</option>
          <option value="above-5000">Above ₹5,000</option>
        </select>
      </label>
      {(category || priceRange) && (
        <button
          className="h-10 border border-[#deded7] bg-white px-4 text-sm text-[#171714] transition-colors hover:bg-[#e9e8df]"
          type="button"
          onClick={onClear}
        >
          Clear filters
        </button>
      )}
    </div>
  )
}
