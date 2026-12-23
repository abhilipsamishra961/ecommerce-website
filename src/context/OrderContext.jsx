import { createContext, useEffect, useState } from 'react'
import {
  ORDERS_STORAGE_KEY,
  readStoredOrders,
  saveOrder,
  updateOrderStatus as persistOrderStatus,
} from '../utils/orders.js'

// eslint-disable-next-line react-refresh/only-export-components
export const OrderContext = createContext(null)

function OrderProvider({ children }) {
  const [orders, setOrders] = useState(readStoredOrders)

  useEffect(() => {
    function syncOrders(event) {
      if (event.key === ORDERS_STORAGE_KEY) setOrders(readStoredOrders())
    }

    window.addEventListener('storage', syncOrders)
    return () => window.removeEventListener('storage', syncOrders)
  }, [])

  function placeOrder(order) {
    const updatedOrders = saveOrder(order)
    setOrders(updatedOrders)
    return order
  }

  function updateOrderStatus(orderId, status) {
    const updatedOrders = persistOrderStatus(orderId, status)
    setOrders(updatedOrders)
    return updatedOrders
  }

  return (
    <OrderContext.Provider value={{ orders, placeOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  )
}

export { OrderProvider }
