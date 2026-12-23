import { Link } from 'react-router-dom'

const navigationItems = [
  { label: 'My Profile', href: '/profile#profile', section: 'profile' },
  { label: 'My Orders', href: '/orders', route: '/orders' },
  { label: 'My Wishlist', href: '/wishlist', route: '/wishlist' },
  { label: 'Saved Addresses', href: '/profile#addresses', section: 'addresses' },
  { label: 'Payment Methods', href: '/profile#payments', section: 'payments' },
  { label: 'Change Password', href: '/profile#password', section: 'password' },
  { label: 'Account Settings', href: '/profile#settings', section: 'settings' },
]

function ProfileSidebar({ name, email, activeSection, currentPath, onLogout }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

  return (
    <aside className="h-fit border border-[#e8e8e3] bg-white p-5 sm:p-6 lg:sticky lg:top-24">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e9e8df] font-medium text-[#171714]" aria-hidden="true">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="m-0 truncate text-sm font-medium text-[#171714]">{name}</p>
          <p className="mb-0 mt-1 break-all text-xs text-[#77796f]">{email}</p>
        </div>
      </div>

      <nav className="mt-5 grid grid-cols-2 gap-1 border-t border-[#e8e8e3] pt-4 text-sm sm:grid-cols-3 lg:grid-cols-1" aria-label="Profile navigation">
        {navigationItems.map((item) => {
          const isActive = item.route
            ? currentPath === item.route
            : activeSection === item.section

          return (
            <Link
              className={`px-3 py-2.5 no-underline transition-colors ${isActive ? 'bg-[#f1f0eb] font-medium text-[#171714]' : 'text-[#62635c] hover:bg-[#f7f7f3] hover:text-[#171714]'}`}
              to={item.href}
              key={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </Link>
          )
        })}
        <button
          className="px-3 py-2.5 text-left text-[#62635c] transition-colors hover:bg-[#f7f7f3] hover:text-[#171714]"
          type="button"
          onClick={onLogout}
        >
          Logout
        </button>
      </nav>
    </aside>
  )
}

export default ProfileSidebar
