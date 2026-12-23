import { useContext, useState } from 'react'
import ProductImage from '../components/products/ProductImage.jsx'
import { CartContext } from '../context/CartContext.jsx'
import { WishlistContext } from '../context/WishlistContext.jsx'
import { products } from '../data/products.js'
import { formatPrice } from '../utils/formatPrice.js'

function Wishlist() {
  const { items, removeFromWishlist } = useContext(WishlistContext)
  const { addToCart } = useContext(CartContext)
  const [message, setMessage] = useState('')
  const savedProducts = products.filter((product) => items.includes(product.id))

  function handleMoveToCart(product) {
    addToCart(product)
    setMessage(`${product.name} added to your cart.`)
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-12">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Saved for later</p>
      <h1 className="mb-8 mt-0 font-serif text-3xl font-medium text-[#171714]">Your wishlist</h1>
      {message && <p className="mb-5 text-sm text-[#52604a]" role="status">{message}</p>}
      {savedProducts.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {savedProducts.map((product) => (
            <article className="flex min-w-0 flex-col border border-[#e8e8e3] bg-white p-3 sm:p-4" key={product.id}>
              <a className="block" href={`/product/${product.id}`}>
                <ProductImage
                  product={product}
                  className="aspect-[3/4] w-full bg-[#ebeae5]"
                  loading="lazy"
                />
              </a>
              <p className="mb-1 mt-4 text-[11px] uppercase tracking-[.1em] text-[#77796f]">{product.category}</p>
              <h2 className="mb-2 mt-0 text-sm font-medium text-[#171714]">
                <a className="text-inherit no-underline hover:underline" href={`/product/${product.id}`}>
                  {product.name}
                </a>
              </h2>
              <p className="mb-4 mt-0 text-sm font-semibold text-[#171714]">{formatPrice(product.price)}</p>
              <div className="mt-auto grid gap-2 sm:grid-cols-2">
                <button
                  className="border border-[#deded7] bg-white px-3 py-2.5 text-sm text-[#171714] transition-colors hover:bg-[#f1f0eb]"
                  type="button"
                  onClick={() => {
                    removeFromWishlist(product.id)
                    setMessage(`${product.name} removed from your wishlist.`)
                  }}
                >
                  Remove from wishlist
                </button>
                <button
                  className="bg-[#1d211b] px-3 py-2.5 text-sm text-white transition-colors hover:bg-[#363b32]"
                  type="button"
                  onClick={() => handleMoveToCart(product)}
                >
                  Move to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-[#e8e8e3] bg-white px-6 py-12 text-center">
          <p className="m-0 text-[#77796f]">Your wishlist is empty.</p>
          <a
            className="mt-5 inline-block bg-[#1d211b] px-5 py-3 text-sm text-white no-underline transition-colors hover:bg-[#363b32]"
            href="/shop"
          >
            Continue shopping
          </a>
        </div>
      )}
    </main>
  )
}

export default Wishlist
