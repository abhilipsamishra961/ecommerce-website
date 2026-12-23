import { createContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import calculateCart from '../utils/calculateCart.js'

// The provider and its context stay together in the requested file structure.
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext(null)

function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('vera-cart', [])
  const {
    items: calculatedItems,
    totalQuantity: cartCount,
    grandTotal: totalPrice,
  } = calculateCart(items)

  const addToCart = (product) => {
    const quantityToAdd = product.quantity ?? 1
    if (!Number.isInteger(quantityToAdd) || quantityToAdd < 1) {
      throw new RangeError('Cart quantity must be a positive whole number.')
    }

    const isSameVariant = (item) => (
      String(item.id) === String(product.id)
      && (item.selectedSize ?? '') === (product.selectedSize ?? '')
      && (item.selectedColor ?? '') === (product.selectedColor ?? '')
    )

    setItems((currentItems) => {
      const firstMatchIndex = currentItems.findIndex(isSameVariant)
      if (firstMatchIndex === -1) {
        return [...currentItems, { ...product, quantity: quantityToAdd }]
      }

      const matchingQuantity = currentItems.reduce(
        (total, item) => total + (isSameVariant(item) ? item.quantity ?? 1 : 0),
        0,
      )
      const mergedProduct = {
        ...currentItems[firstMatchIndex],
        ...product,
        quantity: matchingQuantity + quantityToAdd,
      }

      return currentItems.reduce((updatedItems, item, index) => {
        if (index === firstMatchIndex) updatedItems.push(mergedProduct)
        else if (!isSameVariant(item)) updatedItems.push(item)
        return updatedItems
      }, [])
    })
  }

  const updateQuantity = (itemIndex, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError('Cart quantity must be a positive whole number.')
    }
    setItems((currentItems) => currentItems.map((item, index) => (
      index === itemIndex ? { ...item, quantity } : item
    )))
  }

  const removeFromCart = (itemIndex) => {
    setItems((currentItems) => currentItems.filter((_, index) => index !== itemIndex))
  }

  const clearCart = () => setItems([])

  return (
    <CartContext.Provider value={{
      items,
      calculatedItems,
      cartCount,
      totalPrice,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export { CartProvider }
