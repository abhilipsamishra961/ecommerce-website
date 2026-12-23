function calculateCart(items) {
  const cartItems = items.map((item) => {
    const quantity = item.quantity ?? 1
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError('Cart quantity must be a positive whole number.')
    }
    if (!Number.isFinite(item.price) || item.price < 0) {
      throw new RangeError('Cart item price must be a non-negative number.')
    }

    return {
      ...item,
      quantity,
      subtotal: item.price * quantity,
    }
  })

  return {
    items: cartItems,
    totalQuantity: cartItems.reduce((total, item) => total + item.quantity, 0),
    grandTotal: cartItems.reduce((total, item) => total + item.subtotal, 0),
  }
}

export default calculateCart