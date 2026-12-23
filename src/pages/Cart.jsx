import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'
import ProductImage from '../components/products/ProductImage.jsx'
import { formatPrice } from '../utils/formatPrice.js'

function Cart() {
  const {
    calculatedItems: cartItems,
    cartCount: totalQuantity,
    totalPrice: grandTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext)

  return (
    <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-12">
      <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">Your cart</h1>
      {cartItems.length === 0 ? (
        <div className="mt-6">
          <p className="text-[#77796f]">Your cart is empty.</p>
          <a
            className="mt-4 inline-block bg-[#1d211b] px-5 py-3 text-sm text-white no-underline transition-colors hover:bg-[#363b32]"
            href="/shop"
          >
            Continue shopping
          </a>
        </div>
      ) : (
        <>
          <div className="mt-6">
            {cartItems.map((item, index) => (
              <article
                className="flex flex-wrap items-center gap-4 border-b border-[#deded7] py-4 sm:flex-nowrap"
                key={`${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}-${index}`}
              >
                <ProductImage
                  product={item}
                  color={item.selectedColor}
                  className="h-24 w-20 shrink-0"
                />
                <div>
                  <h2 className="m-0 text-sm font-medium text-[#171714]">{item.name}</h2>
                  <p className="mb-0 mt-2 text-sm text-[#62635c]">Unit price: {formatPrice(item.price)}</p>
                  {(item.selectedSize || item.selectedColor) && (
                    <p className="mb-0 mt-1 text-xs text-[#77796f]">
                      {[item.selectedSize, item.selectedColor].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      className="grid h-8 w-8 place-items-center border border-[#deded7] bg-white text-[#171714] disabled:cursor-not-allowed disabled:text-[#b8b8b0]"
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      disabled={item.quantity <= 1}
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="min-w-5 text-center text-sm" aria-live="polite">{item.quantity}</span>
                    <button
                      className="grid h-8 w-8 place-items-center border border-[#deded7] bg-white text-[#171714]"
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="mb-0 mt-2 text-sm font-medium text-[#171714]">
                    Subtotal: {formatPrice(item.subtotal)}
                  </p>
                </div>
                <button
                  className="ml-auto text-sm text-[#62635c] underline"
                  onClick={() => removeFromCart(index)}
                  type="button"
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
          <div className="mt-6 border-t border-[#deded7] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-[#62635c]">Total quantity</span>
              <strong className="text-[#171714]">{totalQuantity}</strong>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <strong className="text-[#171714]">Grand total</strong>
              <strong className="text-[#171714]">{formatPrice(grandTotal)}</strong>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <a
                className="border border-[#deded7] bg-white px-5 py-3 text-sm text-[#171714] no-underline transition-colors hover:bg-[#e9e8df]"
                href="/shop"
              >
                Continue shopping
              </a>
              <div className="flex flex-wrap gap-3">
                <button
                  className="border border-[#deded7] bg-white px-4 py-3 text-sm text-[#62635c] transition-colors hover:bg-[#e9e8df]"
                  onClick={clearCart}
                  type="button"
                >
                  Clear cart
                </button>
                <Link
                  className="bg-[#1d211b] px-5 py-3 text-sm text-white no-underline transition-colors hover:bg-[#363b32]"
                  to="/checkout"
                >
                  Proceed to checkout
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  )
}

export default Cart
