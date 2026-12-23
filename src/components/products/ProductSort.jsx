export default function ProductSort({ sortBy = 'featured', onSortChange }) {
  return (
    <label className="grid gap-2 text-xs font-medium text-[#77796f]" htmlFor="product-sort">
      Sort by
      <select
        id="product-sort"
        className="h-10 min-w-44 border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none focus:border-[#77796f]"
        name="sort"
        value={sortBy}
        onChange={(event) => onSortChange?.(event.target.value)}
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="name-asc">Name: A to Z</option>
      </select>
    </label>
  )
}
