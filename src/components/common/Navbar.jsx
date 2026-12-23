import { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { CartContext } from '../../context/CartContext.jsx'
import { WishlistContext } from '../../context/WishlistContext.jsx'
import SearchBar from './SearchBar.jsx'

export default function Navbar() {
  const { user } = useContext(AuthContext)
  const cartContext = useContext(CartContext)
  const wishlistContext = useContext(WishlistContext)
  const cartCount = cartContext?.cartCount ?? 0
  const wishlistCount = wishlistContext?.wishlistCount ?? 0
  const location = useLocation()
  const currentPath = location.pathname
  const navLinkClass = (path) => `border-b-2 py-1 no-underline transition-colors ${
    currentPath === path
      ? 'border-[#a5a88f] font-semibold text-[#171714]'
      : 'border-transparent text-[#171714] hover:border-[#a5a88f] hover:text-[#77796f]'
  }`

  return (
    <header className="sticky top-0 z-50 flex min-h-[76px] items-center gap-6 border-b border-[#e8e8e3] bg-white/95 px-[5%] py-3 backdrop-blur-md max-[900px]:flex-wrap max-[900px]:gap-3">
      <Link className="mr-auto shrink-0 text-[23px] font-semibold tracking-[.14em] text-[#171714] no-underline max-[560px]:text-xl" to="/">
        VERA<span className="text-[#a5a88f]">.</span>
      </Link>

      <SearchBar />

      <nav className="flex shrink-0 items-center gap-5 text-sm max-[560px]:gap-3 max-[560px]:text-xs" aria-label="Main navigation">
        <Link className={navLinkClass('/')} to="/" aria-current={currentPath === '/' ? 'page' : undefined}>Home</Link>
        <Link className={navLinkClass('/shop')} to="/shop" aria-current={currentPath === '/shop' ? 'page' : undefined}>Shop</Link>
        <Link className={navLinkClass('/wishlist')} to="/wishlist" aria-current={currentPath === '/wishlist' ? 'page' : undefined}>
          Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
        </Link>
      </nav>

      <div className="flex shrink-0 items-center gap-4 text-sm max-[560px]:gap-2 max-[560px]:text-xs">
        {user ? (
          <Link
            className={`flex shrink-0 items-center gap-2 no-underline transition-colors hover:text-[#77796f] ${currentPath === '/profile' ? 'font-semibold text-[#171714]' : 'text-[#171714]'}`}
            to="/profile"
            title={`My Profile · signed in as ${user.name}`}
            aria-current={currentPath === '/profile' ? 'page' : undefined}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e9e8df] text-xs font-semibold">
              {user.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('')}
            </span>
            <span className="text-sm">My Profile</span>
          </Link>
        ) : (
          <>
            <Link className="text-[#171714] no-underline transition-colors hover:text-[#77796f]" to="/login">Login</Link>
            <Link className="text-[#171714] no-underline transition-colors hover:text-[#77796f]" to="/signup">Sign up</Link>
          </>
        )}
        <Link className="bg-[#1d211b] px-3.5 py-2.5 text-white no-underline transition-colors hover:bg-[#363b32]" to="/cart">
          Cart ({cartCount})
        </Link>
      </div>
    </header>
  )
}
