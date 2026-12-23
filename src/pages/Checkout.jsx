import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { CartContext } from '../context/CartContext.jsx'
import { OrderContext } from '../context/OrderContext.jsx'
import OrderSummary from '../components/checkout/OrderSummary.jsx'
import { paymentMethods } from '../data/paymentMethods.js'
import { formatPrice } from '../utils/formatPrice.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const inputClass = 'mt-2 h-11 w-full border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none transition-colors focus:border-[#77796f]'
const fields = [
  { name: 'fullName', label: 'Full Name', type: 'text', autoComplete: 'name', span: 'sm:col-span-2' },
  { name: 'mobile', label: 'Mobile Number', type: 'tel', autoComplete: 'tel', inputMode: 'numeric' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'address', label: 'House/Street Address', type: 'text', autoComplete: 'street-address', span: 'sm:col-span-2' },
  { name: 'city', label: 'City', type: 'text', autoComplete: 'address-level2' },
  { name: 'state', label: 'State', type: 'text', autoComplete: 'address-level1' },
  { name: 'pin', label: 'PIN Code', type: 'text', autoComplete: 'postal-code', inputMode: 'numeric' },
]
function createOrderId(existingOrders) {
  let orderId
  do {
    const token = window.crypto?.randomUUID?.().replaceAll('-', '').slice(0, 8)
      || Math.random().toString(36).slice(2, 10)
    orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${token.toUpperCase()}`
  } while (existingOrders.some((order) => order.id === orderId))
  return orderId
}

function getOrderTotals(subtotal, email, orders) {
  const hasPreviousOrder = orders.some((order) => (
    (order.customer?.email || order.address?.email)?.toLowerCase() === email.trim().toLowerCase()
  ))
  const discount = emailPattern.test(email.trim()) && !hasPreviousOrder
    ? Math.round(subtotal * 0.1)
    : 0
  const delivery = subtotal > 2500 ? 0 : 99

  return { subtotal, delivery, discount, total: Math.max(0, subtotal + delivery - discount) }
}

function Checkout() {
  const {
    calculatedItems: cartItems,
    totalPrice: grandTotal,
    clearCart,
  } = useContext(CartContext)
  const { user } = useContext(AuthContext)
  const { orders, placeOrder } = useContext(OrderContext)
  const navigate = useNavigate()
  const defaultAddress = user?.addresses?.find((address) => address.isDefault)
    || user?.addresses?.[0]
  const preferredPaymentMethod = paymentMethods.includes(user?.preferredPaymentMethod)
    ? user.preferredPaymentMethod
    : paymentMethods[0]
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress?.id || '')
  const [form, setForm] = useState(() => ({
    fullName: defaultAddress?.fullName || user?.name || '',
    mobile: defaultAddress?.mobile || '',
    email: defaultAddress?.email || user?.email || '',
    address: defaultAddress?.address || '',
    city: defaultAddress?.city || '',
    state: defaultAddress?.state || '',
    pin: defaultAddress?.pin || '',
  }))
  const [paymentMethod, setPaymentMethod] = useState(preferredPaymentMethod)
  const [errors, setErrors] = useState({})
  const [orderError, setOrderError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-12">
        <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">Your cart is empty</h1>
        <p className="mt-3 text-sm text-[#62635c]">Add something to your cart before checking out.</p>
        <Link className="mt-5 inline-block bg-[#1d211b] px-5 py-3 text-sm text-white no-underline hover:bg-[#363b32]" to="/cart">
          Return to cart
        </Link>
      </main>
    )
  }

  const totals = getOrderTotals(grandTotal, form.email, orders)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setOrderError('')
  }

  function selectSavedAddress(addressId) {
    setSelectedAddressId(addressId)
    const savedAddress = user?.addresses?.find((address) => address.id === addressId)
    setForm(savedAddress ? {
      fullName: savedAddress.fullName,
      mobile: savedAddress.mobile,
      email: savedAddress.email,
      address: savedAddress.address,
      city: savedAddress.city,
      state: savedAddress.state,
      pin: savedAddress.pin,
    } : {
      fullName: user?.name || '',
      mobile: '',
      email: user?.email || '',
      address: '',
      city: '',
      state: '',
      pin: '',
    })
    setErrors({})
    setOrderError('')
  }

  function validateForm() {
    const nextErrors = {}
    const name = form.fullName.trim()
    const mobile = form.mobile.replace(/\D/g, '')
    const email = form.email.trim()

    if (name.length < 2) nextErrors.fullName = 'Enter your full name.'
    if (!/^[\d\s()+-]+$/.test(form.mobile) || !/^\d{10}$/.test(mobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.'
    }
    if (!emailPattern.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (form.address.trim().length < 5) nextErrors.address = 'Enter your house and street address.'
    if (form.city.trim().length < 2) nextErrors.city = 'Enter your city.'
    if (form.state.trim().length < 2) nextErrors.state = 'Enter your state.'
    if (!/^\d{6}$/.test(form.pin.trim())) nextErrors.pin = 'Enter a valid 6-digit PIN code.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    setOrderError('')
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const orderTotals = getOrderTotals(grandTotal, form.email, orders)
      const order = {
        id: createOrderId(orders),
        createdAt: new Date().toISOString(),
        items: cartItems.map(({ id, name, image, colors, price, quantity, selectedColor, selectedSize, subtotal }) => ({
          id,
          name,
          image,
          colors,
          price,
          quantity,
          selectedColor,
          selectedSize,
          subtotal,
        })),
        customerId: user?.id || null,
        customer: {
          name: form.fullName.trim(),
          mobile: form.mobile.replace(/\D/g, ''),
          email: form.email.trim(),
        },
        address: {
          street: form.address.trim(),
          city: form.city.trim(),
          state: form.state.trim(),
          pin: form.pin.trim(),
        },
        paymentMethod,
        status: 'Processing',
        ...orderTotals,
      }

      placeOrder(order)
      navigate(`/order-confirmation/${encodeURIComponent(order.id)}`, { replace: true })
      clearCart()
    } catch (error) {
      setOrderError(`We couldn't save your order. Your cart is unchanged. ${error.message}`)
      setIsSubmitting(false)
    }
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Almost yours</p>
      <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">Checkout</h1>
      <p className="mt-3 text-sm text-[#62635c]">Review your order and enter your delivery details.</p>

      <form className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(300px,.8fr)]" noValidate onSubmit={handleSubmit}>
        <div className="space-y-6">
          <section className="border border-[#e8e8e3] bg-white p-5 sm:p-7">
            <h2 className="m-0 font-serif text-xl font-medium text-[#171714]">Delivery address</h2>
            {user?.addresses?.length > 0 && (
              <label className="mt-5 block text-sm font-medium text-[#171714]">
                Use a saved address
                <select
                  className={inputClass}
                  value={selectedAddressId}
                  onChange={(event) => selectSavedAddress(event.target.value)}
                >
                  <option value="">Enter a new address</option>
                  {user.addresses.map((address) => (
                    <option value={address.id} key={address.id}>
                      {address.label} · {address.city}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label className={`block text-sm font-medium text-[#171714] ${field.span || ''}`} key={field.name}>
                  {field.label}
                  <input
                    className={`${inputClass} ${errors[field.name] ? 'border-rose-600 focus:border-rose-600' : ''}`}
                    type={field.type}
                    name={field.name}
                    autoComplete={field.autoComplete}
                    inputMode={field.inputMode}
                    required
                    value={form[field.name]}
                    onChange={updateField}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                  />
                  {errors[field.name] && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id={`${field.name}-error`} role="alert">
                      {errors[field.name]}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </section>

          <fieldset className="border border-[#e8e8e3] bg-white p-5 sm:p-7">
            <legend className="px-1 font-serif text-xl font-medium text-[#171714]">Payment method</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {paymentMethods.map((option) => (
                <label
                  className={`flex min-h-12 cursor-pointer items-center gap-2 border px-3 py-3 text-sm transition-colors ${paymentMethod === option ? 'border-[#1d211b] bg-[#f7f7f3]' : 'border-[#deded7] bg-white'}`}
                  key={option}
                >
                  <input
                    className="accent-[#1d211b]"
                    type="radio"
                    name="paymentMethod"
                    value={option}
                    checked={paymentMethod === option}
                    onChange={() => setPaymentMethod(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            <p className="mb-0 mt-4 text-xs leading-5 text-[#77796f]">
              This demo records your selected payment method; it does not collect payment credentials or process a payment.
            </p>
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-24">
          <OrderSummary items={cartItems} totals={totals} />
          {totals.discount > 0 && (
            <p className="mb-0 mt-3 text-xs leading-5 text-[#52604a]">Your first-order 10% discount is applied.</p>
          )}
          {orderError && <p className="mb-0 mt-4 text-sm text-rose-700" role="alert">{orderError}</p>}
          <button
            className="mt-5 h-12 w-full bg-[#1d211b] px-5 text-sm font-medium text-white transition-colors hover:bg-[#363b32] disabled:cursor-wait disabled:opacity-60"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Placing order…' : `Place order · ${formatPrice(totals.total)}`}
          </button>
          <Link className="mt-4 block text-center text-sm text-[#62635c] underline underline-offset-4" to="/cart">
            Return to cart
          </Link>
        </aside>
      </form>
    </main>
  )
}

export default Checkout
