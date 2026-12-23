export const ORDERS_STORAGE_KEY = 'vera-orders'
export const ORDER_STATUSES = ['Processing', 'Shipped', 'Delivered', 'Cancelled']

export function readStoredOrders() {
  const savedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY)
  if (savedOrders === null) return []

  const orders = JSON.parse(savedOrders)
  if (!Array.isArray(orders) || orders.some((order) => !order || typeof order !== 'object')) {
    throw new Error('Saved order data is invalid.')
  }
  return orders
}

export function saveOrder(order) {
  const orders = readStoredOrders()
  const updatedOrders = [order, ...orders]
  window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders))
  return updatedOrders
}

export function updateOrderStatus(orderId, status) {
  if (!ORDER_STATUSES.includes(status)) {
    throw new RangeError(`Unsupported order status: ${status}`)
  }

  const orders = readStoredOrders()
  const orderExists = orders.some((order) => order.id === orderId)
  if (!orderExists) throw new Error('This order could not be found in saved orders.')

  const updatedOrders = orders.map((order) => (
    order.id === orderId ? { ...order, status } : order
  ))
  window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders))
  return updatedOrders
}
