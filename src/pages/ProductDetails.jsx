import { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext.jsx'
import { WishlistContext } from '../context/WishlistContext.jsx'
import { products, productReviews } from '../data/products.js'
import ProductImage from '../components/products/ProductImage.jsx'
import { formatPrice } from '../utils/formatPrice.js'

function ProductDetails({ productId }) {
  const product = products.find((item) => item.id === Number(productId))
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes.length === 1 ? product.sizes[0] : '',
  )
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || '')
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const cartContext = useContext(CartContext)
  const wishlistContext = useContext(WishlistContext)

  if (!product) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-16">
        <h1 className="font-serif text-3xl font-medium text-[#171714]">Product not found</h1>
        <a className="mt-4 inline-block text-sm text-[#62635c] underline" href="/shop">Return to shop</a>
      </main>
    )
  }

  const isWishlisted = wishlistContext?.items.includes(product.id) ?? false
  const averageRating = product.rating.toFixed(1)

  function addProductToCart() {
    if (!selectedSize || !selectedColor) {
      setMessage('Please choose a size and color before adding this item to your cart.')
      return
    }

    cartContext?.addToCart({
      ...product,
      quantity,
      selectedSize,
      selectedColor,
    })
    setMessage(`${product.name} added to your cart.`)
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-10 md:py-14">
      <a className="mb-8 inline-flex items-center gap-2 text-sm text-[#62635c] no-underline hover:text-[#171714]" href="/shop">
        <span aria-hidden="true">←</span> Back to shop
      </a>
      <section className="grid gap-8 md:grid-cols-2 md:gap-12">
        <ProductImage
          product={product}
          color={selectedColor}
          className="aspect-[4/5] w-full bg-[#ebeae5]"
        />
        <div className="py-2">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">{product.category}</p>
          <h1 className="m-0 font-serif text-3xl font-medium text-[#171714] md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-xl font-medium text-[#171714]">{formatPrice(product.price)}</p>
          <a className="mt-3 inline-flex items-center gap-2 text-sm text-[#62635c] no-underline hover:underline" href="#reviews">
            <span className="text-amber-600" aria-label={`${averageRating} out of 5 stars`}>★</span>
            <span>{averageRating} ({product.reviewCount} reviews)</span>
          </a>
          <p className="mt-6 leading-7 text-[#62635c]">{product.description}</p>

          <fieldset className="mt-7 border-0 p-0">
            <legend className="mb-3 text-sm font-medium text-[#171714]">
              Size <span className="font-normal text-[#77796f]">{selectedSize && `· ${selectedSize}`}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  className={`min-w-11 border px-3 py-2 text-sm transition-colors ${selectedSize === size ? 'border-[#1d211b] bg-[#1d211b] text-white' : 'border-[#deded7] bg-white text-[#171714] hover:border-[#77796f]'}`}
                  key={size}
                  type="button"
                  aria-pressed={selectedSize === size}
                  onClick={() => {
                    setSelectedSize(size)
                    setMessage('')
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6 border-0 p-0">
            <legend className="mb-3 text-sm font-medium text-[#171714]">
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
                  onClick={() => {
                    setSelectedColor(color.name)
                    setMessage('')
                  }}
                >
                  <span className="h-7 w-7 rounded-full border border-black/10" style={{ backgroundColor: color.code || color.value }} />
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex h-11 items-center border border-[#deded7] bg-white">
              <button
                className="grid h-10 w-10 place-items-center text-lg text-[#171714] disabled:cursor-not-allowed disabled:text-[#b8b8b0]"
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              >
                −
              </button>
              <span className="min-w-8 text-center text-sm" aria-live="polite">{quantity}</span>
              <button
                className="grid h-10 w-10 place-items-center text-lg text-[#171714]"
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((current) => current + 1)}
              >
                +
              </button>
            </div>
            <button
              className="h-11 flex-1 bg-[#1d211b] px-5 text-sm font-medium text-white transition-colors hover:bg-[#363b32]"
              type="button"
              onClick={addProductToCart}
            >
              Add to cart
            </button>
            <button
              className={`grid h-11 w-11 shrink-0 place-items-center border border-[#deded7] bg-white transition-colors hover:bg-[#f1f0eb] ${isWishlisted ? 'text-rose-600' : 'text-[#171714]'}`}
              type="button"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={isWishlisted}
              onClick={() => wishlistContext?.toggleWishlist(product.id)}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />
              </svg>
            </button>
          </div>
          {message && <p className="mt-3 text-sm text-[#52604a]" role="status">{message}</p>}
        </div>
      </section>

      <section id="reviews" className="mt-16 border-t border-[#deded7] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Customer feedback</p>
            <h2 className="m-0 font-serif text-2xl font-medium text-[#171714]">Ratings &amp; reviews</h2>
          </div>
          <p className="m-0 text-sm text-[#62635c]">
            <span className="text-amber-600">★</span> {averageRating} out of 5 · {product.reviewCount} reviews
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {productReviews.map((review) => (
            <article className="border border-[#e8e8e3] bg-white p-5" key={review.name}>
              <p className="m-0 text-sm tracking-wider text-amber-600" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </p>
              <h3 className="mb-1 mt-3 text-sm font-medium text-[#171714]">{review.title}</h3>
              <p className="m-0 text-sm leading-6 text-[#62635c]">{review.comment}</p>
              <p className="mb-0 mt-4 text-xs text-[#77796f]">{review.name} · {review.date}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ProductDetails
