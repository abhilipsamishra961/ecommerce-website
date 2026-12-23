import ProductImage from '../products/ProductImage.jsx'
import { formatPrice } from '../../utils/formatPrice.js'

function OrderSummary({ items, totals }) {
  return (
    <section className="border border-[#e8e8e3] bg-white p-5 sm:p-6">
      <h2 className="m-0 font-serif text-xl font-medium text-[#171714]">Order summary</h2>
      <div className="mt-4 divide-y divide-[#e8e8e3]">
        {items.map((item, index) => (
          <article className="flex gap-3 py-4 first:pt-0 last:pb-0" key={`${item.id}-${item.selectedSize || ''}-${item.selectedColor || ''}-${index}`}>
            <ProductImage
              product={item}
              color={item.selectedColor}
              className="h-20 w-16 shrink-0 bg-[#ebeae5]"
              alt={`${item.name}${item.selectedColor ? ` in ${item.selectedColor}` : ''}`}
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <h3 className="m-0 text-sm font-medium text-[#171714]">{item.name}</h3>
              <p className="mb-0 mt-1 text-xs text-[#62635c]">
                {[item.selectedColor, item.selectedSize, `Qty ${item.quantity}`].filter(Boolean).join(' · ')}
              </p>
              <p className="mb-0 mt-2 text-sm text-[#171714]">{formatPrice(item.subtotal)}</p>
            </div>
          </article>
        ))}
      </div>

      <dl className="mb-0 mt-5 space-y-3 border-t border-[#e8e8e3] pt-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-[#62635c]">Subtotal</dt>
          <dd className="m-0 text-[#171714]">{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-[#62635c]">Delivery</dt>
          <dd className="m-0 text-[#171714]">{totals.delivery === 0 ? 'Free' : formatPrice(totals.delivery)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-[#62635c]">Discount</dt>
          <dd className="m-0 text-[#52604a]">−{formatPrice(totals.discount)}</dd>
        </div>
        <div className="flex justify-between gap-3 border-t border-[#e8e8e3] pt-3 text-base font-semibold">
          <dt className="text-[#171714]">Total</dt>
          <dd className="m-0 text-[#171714]">{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {totals.subtotal <= 2500 && (
        <p className="mb-0 mt-3 text-xs leading-5 text-[#77796f]">Free delivery on orders over ₹2,500.</p>
      )}
    </section>
  )
}

export default OrderSummary
