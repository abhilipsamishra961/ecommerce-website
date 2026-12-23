import { createContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

// Keep the context in the requested WishlistContext file.
// eslint-disable-next-line react-refresh/only-export-components
export const WishlistContext = createContext(null)

function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('vera-wishlist', [])
  const wishlistCount = items.length

  const addToWishlist = (productId) => {
    setItems((currentItems) => (
      currentItems.includes(productId) ? currentItems : [...currentItems, productId]
    ))
  }

  const removeFromWishlist = (productId) => {
    setItems((currentItems) => currentItems.filter((id) => id !== productId))
  }

  const toggleWishlist = (productId) => {
    setItems((currentItems) => currentItems.includes(productId)
      ? currentItems.filter((id) => id !== productId)
      : [...currentItems, productId])
  }

  return (
    <WishlistContext.Provider value={{
      items,
      wishlistCount,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
    }}>
      {children}
    </WishlistContext.Provider>
  )
}

export { WishlistProvider }
