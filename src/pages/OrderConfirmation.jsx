import { useContext, useMemo } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { OrderContext } from '../context/OrderContext.jsx'
import OrderSummary from '../components/checkout/OrderSummary.jsx'
import { ORDER_STATUSES } from '../utils/orders.js'

function OrderConfirmation() {
  const { orderId } = useParams()
  const location = useLocation()
  const { orders } = useContext(OrderContext)
  const isConfirmation = location.pathname.startsWith('/order-confirmation/')
  const order = useMemo(() => orders.find((savedOrder) => savedOrder.id === orderId), [orders, orderId])

  if (!order) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-12">
        <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">Order not found</h1>
        <p className="mt-3 text-sm text-[#62635c]">This order is not available in this browser.</p>
        <Link className="mt-5 inline-block bg-[#1d211b] px-5 py-3 text-sm text-white no-underline hover:bg-[#363b32]" to="/shop">
          Continue shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-5 py-10 sm:px-6 sm:py-12">
      <section className="border border-[#e8e8e3] bg-white px-5 py-8 text-center sm:px-8">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#eef0e8] text-xl text-[#52604a]" aria-hidden="true">✓</span>
        <p className="mb-2 mt-4 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Thank you for shopping VERA</p>
        <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">
          {isConfirmation ? 'Your order is confirmed' : 'Order details'}
        </h1>
        <p className="mb-0 mt-3 text-sm text-[#62635c]">
          {isConfirmation ? 'We’ve saved your order details in this browser.' : 'Your order and delivery information.'}
        </p>
        <p className="mb-0 mt-4 text-sm text-[#62635c]">
          Order ID <strong className="break-all text-[#171714]">{order.id}</strong>
        </p>
        <p className="mb-0 mt-2 text-sm text-[#62635c]">
          Status: <strong className="font-medium text-[#171714]">{order.status || 'Processing'}</strong>
        </p>
      </section>

      <div className="mt-7 grid items-start gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
        <OrderSummary items={order.items} totals={order} />
        <section className="border border-[#e8e8e3] bg-white p-5 sm:p-6">
          <h2 className="m-0 font-serif text-xl font-medium text-[#171714]">Delivery details</h2>
          <address className="mt-4 not-italic text-sm leading-6 text-[#62635c]">
            <strong className="text-[#171714]">{order.customer?.name || order.address.fullName}</strong><br />
            {order.address.street || order.address.address}<br />
            {order.address.city}, {order.address.state} {order.address.pin}<br />
            {order.customer?.mobile || order.address.mobile}<br />
            {order.customer?.email || order.address.email}
          </address>
          <p className="mb-0 mt-5 border-t border-[#e8e8e3] pt-4 text-sm">
            <span className="text-[#62635c]">Payment method: </span>
            <strong className="font-medium text-[#171714]">{order.paymentMethod}</strong>
          </p>
          <p className="mb-0 mt-3 text-xs leading-5 text-[#77796f]">
            Demo checkout only; this order confirmation does not represent a payment transaction.
          </p>
          <section className="mt-6 border-t border-[#e8e8e3] pt-5" id="tracking">
            <h3 className="m-0 text-sm font-medium text-[#171714]">Track Order</h3>
            {order.status === 'Cancelled' ? (
              <p className="mb-0 mt-3 text-sm text-[#62635c]" role="status">This order has been cancelled.</p>
            ) : (
              <ol className="mb-0 mt-4 space-y-3">
                {ORDER_STATUSES.filter((status) => status !== 'Cancelled').map((status, index) => {
                  const currentIndex = ORDER_STATUSES.indexOf(order.status || 'Processing')
                  const isComplete = index <= currentIndex
                  return (
                    <li className={`flex items-center gap-3 text-sm ${isComplete ? 'text-[#171714]' : 'text-[#999a91]'}`} key={status}>
                      <span className={`grid h-6 w-6 place-items-center rounded-full border text-xs ${isComplete ? 'border-[#52604a] bg-[#eef0e8] text-[#52604a]' : 'border-[#deded7]'}`} aria-hidden="true">
                        {isComplete ? '✓' : index + 1}
                      </span>
                      <span>{status}</span>
                      {status === (order.status || 'Processing') && <span className="text-xs text-[#77796f]">Current</span>}
                    </li>
                  )
                })}
              </ol>
            )}
          </section>
          <Link className="mt-6 inline-block text-sm text-[#171714] underline underline-offset-4" to="/shop">
            Continue shopping
          </Link>
        </section>
      </div>
    </main>
  )
}

export default OrderConfirmation
