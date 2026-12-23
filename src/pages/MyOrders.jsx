import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { OrderContext } from '../context/OrderContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'

function MyOrders() {
  const { user } = useContext(AuthContext)
  const { orders, updateOrderStatus } = useContext(OrderContext)
  const [actionError, setActionError] = useState('')
  const userOrders = orders.filter(
    (order) => order.customerId === user?.id
      || (!order.customerId
        && (order.customer?.email || order.address?.email)?.toLowerCase() === user?.email?.toLowerCase()),
  ).sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt))

  function cancelOrder(orderId) {
    try {
      updateOrderStatus(orderId, 'Cancelled')
      setActionError('')
    } catch (error) {
      setActionError(`We couldn't update this order. ${error.message}`)
    }
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-12">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Your account</p>
      <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">My Orders</h1>
      {actionError && <p className="mt-4 text-sm text-rose-700" role="alert">{actionError}</p>}
      {userOrders.length === 0 ? (
        <div className="mt-7 border border-[#e8e8e3] bg-white px-6 py-12 text-center">
          <p className="m-0 text-[#77796f]">You don’t have any orders yet.</p>
          <Link
            className="mt-5 inline-block bg-[#1d211b] px-5 py-3 text-sm text-white no-underline transition-colors hover:bg-[#363b32]"
            to="/shop"
          >
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="mt-7 space-y-4">
          {userOrders.map((order) => {
            const itemCount = order.items.reduce((total, item) => total + (item.quantity ?? 1), 0)
            return (
              <article className="border border-[#e8e8e3] bg-white p-5 sm:p-6" key={order.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="mb-1 text-xs text-[#77796f]">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <h2 className="m-0 break-all text-sm font-medium text-[#171714]">{order.id}</h2>
                  </div>
                  <div className="text-right">
                    <strong className="block text-sm text-[#171714]">{formatPrice(order.total)}</strong>
                    <span className="mt-1 inline-block border border-[#deded7] px-2 py-1 text-xs text-[#62635c]">
                      {order.status || 'Processing'}
                    </span>
                  </div>
                </div>
                <p className="mb-0 mt-3 text-sm text-[#62635c]">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} · {order.paymentMethod}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    className="text-sm text-[#171714] underline underline-offset-4"
                    to={`/orders/${encodeURIComponent(order.id)}`}
                  >
                    View Details
                  </Link>
                  <Link
                    className="text-sm text-[#171714] underline underline-offset-4"
                    to={`/orders/${encodeURIComponent(order.id)}#tracking`}
                  >
                    Track Order
                  </Link>
                  {(order.status || 'Processing') === 'Processing' && (
                    <button
                      className="text-sm text-[#62635c] underline underline-offset-4"
                      type="button"
                      onClick={() => cancelOrder(order.id)}
                    >
                      Cancel order
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
      <p className="mb-0 mt-4 text-xs text-[#77796f]">Orders are saved locally in this browser for this demo.</p>
    </main>
  )
}

export default MyOrders
