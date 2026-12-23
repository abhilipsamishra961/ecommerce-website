import { useContext, useRef, useState } from 'react'
import { CartContext } from '../../context/CartContext.jsx'
import { WishlistContext } from '../../context/WishlistContext.jsx'
import { formatPrice } from '../../utils/formatPrice.js'
import ProductImage from './ProductImage.jsx'

function ProductCard({ product }) {
  const cartContext = useContext(CartContext)
  const wishlistContext = useContext(WishlistContext)
  const isWishlisted = wishlistContext?.items.includes(product.id) ?? false
  const detailsUrl = `/product/${product.id}`
  const quickAddDialogRef = useRef(null)
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.length === 1 ? product.sizes[0] : '',
  )
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '')
  const [feedback, setFeedback] = useState('')

  function openQuickAdd() {
    setFeedback('')
    quickAddDialogRef.current?.showModal()
  }

  function addProductToCart() {
    if (!selectedSize) return

    cartContext?.addToCart({
      ...product,
      quantity: 1,
      selectedSize,
      selectedColor,
    })
    setFeedback(`${product.name} added to your cart.`)
    quickAddDialogRef.current?.close()
  }

  return (
    <article className="group min-w-0">
      <div className="relative overflow-hidden bg-[#ebeae5]">
        <a href={detailsUrl} aria-label={`View ${product.name} details`}>
          <img
            className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </a>
        <button
          className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 shadow-sm transition-colors hover:bg-white ${isWishlisted ? 'text-rose-600' : 'text-[#252720]'}`}
          onClick={() => wishlistContext?.toggleWishlist(product.id)}
          type="button"
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
          </svg>
        </button>
      </div>
      <p className="mb-1 mt-3 text-[11px] uppercase tracking-[.1em] text-[#77796f]">{product.category}</p>
      <h3 className="mb-2 mt-0 text-sm font-medium text-[#171714]">
        <a className="text-inherit no-underline hover:underline" href={detailsUrl}>{product.name}</a>
      </h3>
      <div className="flex items-center justify-between gap-2">
        <p className="m-0 text-sm font-semibold text-[#171714]">{formatPrice(product.price)}</p>
        <button
          className="bg-[#1d211b] px-3 py-2 text-xs text-white transition-colors hover:bg-[#363b32] sm:px-4 sm:text-sm"
          onClick={openQuickAdd}
          type="button"
          aria-haspopup="dialog"
          aria-controls={`quick-add-dialog-${product.id}`}
        >
          Add to cart
        </button>
      </div>
      {feedback && <p className="mt-2 text-xs text-[#52604a]" role="status">{feedback}</p>}

      <dialog
        ref={quickAddDialogRef}
        id={`quick-add-dialog-${product.id}`}
        className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto border-0 bg-white p-0 text-[#171714] shadow-xl backdrop:bg-black/50"
        aria-labelledby={`quick-add-title-${product.id}`}
        onClick={(event) => {
          if (event.target === quickAddDialogRef.current) quickAddDialogRef.current.close()
        }}
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mb-1 text-[11px] uppercase tracking-[.14em] text-[#77796f]">Select options</p>
              <h2 id={`quick-add-title-${product.id}`} className="m-0 font-serif text-2xl font-medium">
                {product.name}
              </h2>
              <p className="mb-0 mt-2 text-sm font-medium">{formatPrice(product.price)}</p>
            </div>
            <button
              className="grid h-9 w-9 shrink-0 place-items-center border border-[#deded7] bg-white text-lg text-[#171714] hover:bg-[#f1f0eb]"
              type="button"
              aria-label="Close size and color options"
              onClick={() => quickAddDialogRef.current?.close()}
            >
              ×
            </button>
          </div>

          <ProductImage
            product={product}
            color={selectedColor}
            className="mt-5 aspect-[4/3] w-full bg-[#ebeae5]"
            alt={`${product.name}${selectedColor ? ` in ${selectedColor}` : ''}`}
          />

          <fieldset className="mt-6 border-0 p-0">
            <legend className="mb-3 text-sm font-medium">
              Choose a size <span className="text-rose-600" aria-hidden="true">*</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  className={`min-w-11 border px-3 py-2 text-sm transition-colors ${selectedSize === size ? 'border-[#1d211b] bg-[#1d211b] text-white' : 'border-[#deded7] bg-white text-[#171714] hover:border-[#77796f]'}`}
                  key={size}
                  type="button"
                  aria-pressed={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="mb-0 mt-2 text-xs text-[#77796f]">Select a size to continue.</p>}
          </fieldset>

          {product.colors.length > 0 && (
            <fieldset className="mt-6 border-0 p-0">
              <legend className="mb-3 text-sm font-medium">
                Color <span className="font-normal text-[#77796f]">{selectedColor && `· ${selectedColor}`}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    className={`grid h-9 w-9 place-items-center rounded-full border-2 ${selectedColor === color.name ? 'border-[#171714]' : 'border-transparent'}`}
                    key={color.name}
                    type="button"
                    aria-label={color.name}
                    aria-pressed={selectedColor === color.name}
                    onClick={() => setSelectedColor(color.name)}
                  >
                    <span
                      className="h-7 w-7 rounded-full border border-black/10"
                      style={{ backgroundColor: color.code || color.value }}
                    />
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <button
            className="mt-7 h-11 w-full bg-[#1d211b] px-5 text-sm font-medium text-white transition-colors hover:bg-[#363b32] disabled:cursor-not-allowed disabled:opacity-50"
            type="button"
            disabled={!selectedSize}
            onClick={addProductToCart}
          >
            Add to cart
          </button>
        </div>
      </dialog>
    </article>
  )
}

export default ProductCard
