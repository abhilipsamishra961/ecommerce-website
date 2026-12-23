import { useContext, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AccountSection from '../components/profile/AccountSection.jsx'
import ProfileSidebar from '../components/profile/ProfileSidebar.jsx'
import { AuthContext } from '../context/AuthContext.jsx'
import { OrderContext } from '../context/OrderContext.jsx'
import { WishlistContext } from '../context/WishlistContext.jsx'
import { paymentMethods } from '../data/paymentMethods.js'
import { products } from '../data/products.js'
import { formatPrice } from '../utils/formatPrice.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const inputClass = 'mt-2 h-11 w-full border border-[#deded7] bg-white px-3 text-sm text-[#171714] outline-none transition-colors focus:border-[#77796f]'
const addressFields = [
  { name: 'label', label: 'Address label', autoComplete: 'off' },
  { name: 'fullName', label: 'Full name', autoComplete: 'name' },
  { name: 'mobile', label: 'Mobile number', autoComplete: 'tel', type: 'tel' },
  { name: 'email', label: 'Email address', autoComplete: 'email', type: 'email' },
  { name: 'address', label: 'House / street address', autoComplete: 'street-address', span: 'sm:col-span-2' },
  { name: 'city', label: 'City', autoComplete: 'address-level2' },
  { name: 'state', label: 'State', autoComplete: 'address-level1' },
  { name: 'pin', label: 'PIN code', autoComplete: 'postal-code', inputMode: 'numeric' },
]

const emptyAddress = {
  label: 'Home',
  fullName: '',
  mobile: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pin: '',
  isDefault: false,
}

function makeAddressId() {
  return window.crypto?.randomUUID?.()
    || `address-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}

function Profile() {
  const {
    user,
    logout,
    updateProfile,
    changePassword,
    updateAddresses,
    setPreferredPaymentMethod,
    updateRememberMe,
  } = useContext(AuthContext)
  const { orders } = useContext(OrderContext)
  const { items: wishlistIds, removeFromWishlist } = useContext(WishlistContext)
  const location = useLocation()
  const navigate = useNavigate()
  const [profileForm, setProfileForm] = useState(() => ({
    name: user.name,
    email: user.email,
  }))
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')
  const [profileError, setProfileError] = useState('')
  const [addressForm, setAddressForm] = useState(() => ({
    ...emptyAddress,
    fullName: user.name,
    email: user.email,
  }))
  const [editingAddressId, setEditingAddressId] = useState('')
  const [addressMessage, setAddressMessage] = useState('')
  const [addressError, setAddressError] = useState('')
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [paymentMessage, setPaymentMessage] = useState('')
  const [settingsMessage, setSettingsMessage] = useState('')
  const addresses = Array.isArray(user.addresses) ? user.addresses : []
  const preferredPaymentMethod = paymentMethods.includes(user.preferredPaymentMethod)
    ? user.preferredPaymentMethod
    : paymentMethods[0]
  const activeSection = location.hash.slice(1) || 'profile'
  const userOrders = orders
    .filter((order) => order.customerId === user.id
      || (!order.customerId
        && (order.customer?.email || order.address?.email)?.toLowerCase() === user.email.toLowerCase()))
    .sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt))
  const savedProducts = products.filter((product) => wishlistIds.includes(product.id))

  useEffect(() => {
    if (!location.hash) return
    const section = document.getElementById(location.hash.slice(1))
    section?.scrollIntoView()
  }, [location.hash])

  function handleLogout() {
    logout()
    navigate('/')
  }

  function handleProfileChange(event) {
    const { name, value } = event.target
    setProfileForm((current) => ({ ...current, [name]: value }))
    setProfileError('')
    setProfileMessage('')
  }

  function saveProfile(event) {
    event.preventDefault()
    setProfileError('')
    setProfileMessage('')
    if (!emailPattern.test(profileForm.email.trim())) {
      setProfileError('Enter a valid email address.')
      return
    }

    try {
      updateProfile(profileForm)
      setIsEditingProfile(false)
      setProfileMessage('Your profile details have been saved.')
    } catch (error) {
      setProfileError(error.message)
    }
  }

  function resetProfileForm() {
    setProfileForm({ name: user.name, email: user.email })
    setIsEditingProfile(false)
    setProfileError('')
    setProfileMessage('')
  }

  function handleAddressFieldChange(event) {
    const { name, value, checked, type } = event.target
    setAddressForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setAddressError('')
    setAddressMessage('')
  }

  function resetAddressForm() {
    setAddressForm({
      ...emptyAddress,
      fullName: user.name,
      email: user.email,
    })
    setEditingAddressId('')
    setAddressError('')
    setAddressMessage('')
  }

  function saveAddress(event) {
    event.preventDefault()
    setAddressError('')
    setAddressMessage('')
    const mobile = addressForm.mobile.replace(/\D/g, '')
    if (addressForm.fullName.trim().length < 2) {
      setAddressError('Enter the recipient’s full name.')
      return
    }
    if (!/^\d{10}$/.test(mobile)) {
      setAddressError('Enter a valid 10-digit mobile number.')
      return
    }
    if (!emailPattern.test(addressForm.email.trim())) {
      setAddressError('Enter a valid email address.')
      return
    }
    if (addressForm.address.trim().length < 5
      || addressForm.city.trim().length < 2
      || addressForm.state.trim().length < 2
      || !/^\d{6}$/.test(addressForm.pin.trim())) {
      setAddressError('Enter a complete address and a valid 6-digit PIN code.')
      return
    }

    const hasOtherDefaultAddress = addresses.some((address) => (
      address.id !== editingAddressId && address.isDefault
    ))
    const wasEditingDefault = addresses.some((address) => (
      address.id === editingAddressId && address.isDefault
    ))
    const nextAddress = {
      ...addressForm,
      id: editingAddressId || makeAddressId(),
      label: addressForm.label.trim() || 'Address',
      fullName: addressForm.fullName.trim(),
      mobile,
      email: addressForm.email.trim().toLowerCase(),
      address: addressForm.address.trim(),
      city: addressForm.city.trim(),
      state: addressForm.state.trim(),
      pin: addressForm.pin.trim(),
      isDefault: addresses.length === 0
        || addressForm.isDefault
        || (wasEditingDefault && !hasOtherDefaultAddress),
    }
    const nextAddresses = addresses
      .filter((address) => address.id !== editingAddressId)
      .map((address) => nextAddress.isDefault ? { ...address, isDefault: false } : address)
    nextAddresses.push(nextAddress)

    try {
      updateAddresses(nextAddresses)
      resetAddressForm()
      setAddressMessage(editingAddressId ? 'Address updated.' : 'Address saved.')
    } catch (error) {
      setAddressError(`We couldn’t save this address. ${error.message}`)
    }
  }

  function editAddress(address) {
    setEditingAddressId(address.id)
    setAddressForm({ ...emptyAddress, ...address })
    setAddressError('')
    setAddressMessage('')
  }

  function deleteAddress(addressId) {
    const nextAddresses = addresses.filter((address) => address.id !== addressId)
    if (addresses.find((address) => address.id === addressId)?.isDefault && nextAddresses.length) {
      nextAddresses[0] = { ...nextAddresses[0], isDefault: true }
    }

    try {
      updateAddresses(nextAddresses)
      if (editingAddressId === addressId) resetAddressForm()
      setAddressError('')
      setAddressMessage('Address removed.')
    } catch (error) {
      setAddressError(`We couldn’t remove this address. ${error.message}`)
    }
  }

  function handlePasswordFieldChange(event) {
    const { name, value } = event.target
    setPasswordForm((current) => ({ ...current, [name]: value }))
    setPasswordError('')
    setPasswordMessage('')
  }

  async function savePassword(event) {
    event.preventDefault()
    setPasswordError('')
    setPasswordMessage('')
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('The new passwords do not match.')
      return
    }

    try {
      await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
      setPasswordMessage('Your password has been changed.')
    } catch (error) {
      setPasswordError(error.message)
    }
  }

  function savePaymentPreference(method) {
    try {
      setPreferredPaymentMethod(method)
      setPaymentMessage('Your preferred payment option has been saved.')
    } catch (error) {
      setPaymentMessage(`We couldn’t save this preference. ${error.message}`)
    }
  }

  function changeRememberMe(event) {
    try {
      updateRememberMe(event.target.checked)
      setSettingsMessage('Your sign-in preference has been updated.')
    } catch (error) {
      setSettingsMessage(`We couldn’t update this setting. ${error.message}`)
    }
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-5 py-10 sm:px-6 sm:py-12">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.18em] text-[#77796f]">Your account</p>
      <h1 className="m-0 font-serif text-3xl font-medium text-[#171714]">My Profile</h1>
      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <ProfileSidebar
          name={user.name}
          email={user.email}
          activeSection={activeSection}
          currentPath={location.pathname}
          onLogout={handleLogout}
        />

        <div className="min-w-0 space-y-5">
          <AccountSection
            id="profile"
            title="Profile information"
            description="Keep your contact details up to date."
            action={!isEditingProfile && (
              <button
                className="text-sm text-[#171714] underline underline-offset-4"
                type="button"
                onClick={() => {
                  setProfileForm({ name: user.name, email: user.email })
                  setIsEditingProfile(true)
                  setProfileError('')
                  setProfileMessage('')
                }}
              >
                Edit details
              </button>
            )}
          >
            {isEditingProfile ? (
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={saveProfile}>
                <label className="text-sm font-medium text-[#171714]">
                  Full name
                  <input className={inputClass} name="name" autoComplete="name" required value={profileForm.name} onChange={handleProfileChange} />
                </label>
                <label className="text-sm font-medium text-[#171714]">
                  Email address
                  <input className={inputClass} name="email" type="email" autoComplete="email" required value={profileForm.email} onChange={handleProfileChange} />
                </label>
                <div className="flex flex-wrap gap-3 sm:col-span-2">
                  <button className="bg-[#1d211b] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#363b32]" type="submit">
                    Save changes
                  </button>
                  <button className="border border-[#deded7] bg-white px-5 py-2.5 text-sm text-[#171714] hover:bg-[#f7f7f3]" type="button" onClick={resetProfileForm}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <dl className="grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs uppercase tracking-[.1em] text-[#77796f]">Full name</dt>
                  <dd className="mb-0 mt-2 text-sm font-medium text-[#171714]">{user.name}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[.1em] text-[#77796f]">Email address</dt>
                  <dd className="mb-0 mt-2 break-all text-sm font-medium text-[#171714]">{user.email}</dd>
                </div>
              </dl>
            )}
            {profileError && <p className="mb-0 mt-4 text-sm text-rose-700" role="alert">{profileError}</p>}
            {profileMessage && <p className="mb-0 mt-4 text-sm text-[#52604a]" role="status">{profileMessage}</p>}
          </AccountSection>

          <AccountSection
            id="orders"
            title="My Orders"
            description="Recent purchases and their current status."
            action={<Link className="text-sm text-[#171714] underline underline-offset-4" to="/orders">View all orders</Link>}
          >
            {userOrders.length ? (
              <div className="divide-y divide-[#e8e8e3]">
                {userOrders.slice(0, 3).map((order) => (
                  <Link
                    className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                    to={`/orders/${encodeURIComponent(order.id)}`}
                    key={order.id}
                  >
                    <span>
                      <span className="block text-sm font-medium text-[#171714]">{order.id}</span>
                      <span className="mt-1 block text-xs text-[#77796f]">
                        {new Date(order.createdAt).toLocaleDateString()} · {order.items.reduce((total, item) => total + (item.quantity || 1), 0)} items
                      </span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="border border-[#deded7] px-2 py-1 text-xs text-[#62635c]">{order.status || 'Processing'}</span>
                      <span className="text-sm font-medium text-[#171714]">{formatPrice(order.total)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="m-0 text-sm text-[#77796f]">You don’t have any orders yet.</p>
            )}
          </AccountSection>

          <AccountSection
            id="wishlist"
            title="My Wishlist"
            description={`${savedProducts.length} saved ${savedProducts.length === 1 ? 'item' : 'items'}.`}
            action={<Link className="text-sm text-[#171714] underline underline-offset-4" to="/wishlist">Open wishlist</Link>}
          >
            {savedProducts.length ? (
              <ul className="m-0 divide-y divide-[#e8e8e3] p-0">
                {savedProducts.slice(0, 5).map((product) => (
                  <li className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0" key={product.id}>
                    <Link className="text-sm text-[#171714] underline-offset-4 hover:underline" to={`/product/${product.id}`}>
                      {product.name}
                    </Link>
                    <button
                      className="shrink-0 text-xs text-[#77796f] underline underline-offset-4 hover:text-[#171714]"
                      type="button"
                      onClick={() => removeFromWishlist(product.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="m-0 text-sm text-[#77796f]">Your wishlist is empty.</p>
            )}
          </AccountSection>

          <AccountSection
            id="addresses"
            title="Saved Addresses"
            description="Manage delivery addresses for a faster checkout."
          >
            {addresses.length > 0 && (
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                {addresses.map((address) => (
                  <article className="border border-[#e8e8e3] p-4" key={address.id}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="m-0 text-sm font-medium text-[#171714]">{address.label}</p>
                        {address.isDefault && <p className="mb-0 mt-1 text-xs text-[#52604a]">Default address</p>}
                      </div>
                      <div className="flex gap-3 text-xs">
                        <button className="text-[#171714] underline underline-offset-4" type="button" onClick={() => editAddress(address)}>Edit</button>
                        <button className="text-[#77796f] underline underline-offset-4 hover:text-rose-700" type="button" onClick={() => deleteAddress(address.id)}>Delete</button>
                      </div>
                    </div>
                    <p className="mb-0 mt-3 text-sm leading-6 text-[#62635c]">
                      {address.fullName}<br />
                      {address.address}<br />
                      {address.city}, {address.state} {address.pin}<br />
                      {address.mobile}
                    </p>
                  </article>
                ))}
              </div>
            )}
            <form className="border-t border-[#e8e8e3] pt-5" onSubmit={saveAddress}>
              <h3 className="m-0 text-sm font-medium text-[#171714]">{editingAddressId ? 'Edit address' : 'Add an address'}</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {addressFields.map((field) => (
                  <label className={`text-sm font-medium text-[#171714] ${field.span || ''}`} key={field.name}>
                    {field.label}
                    <input
                      className={inputClass}
                      name={field.name}
                      type={field.type || 'text'}
                      autoComplete={field.autoComplete}
                      inputMode={field.inputMode}
                      required={field.name !== 'label'}
                      value={addressForm[field.name]}
                      onChange={handleAddressFieldChange}
                    />
                  </label>
                ))}
                <label className="flex items-center gap-2 text-sm text-[#62635c] sm:col-span-2">
                  <input className="accent-[#1d211b]" type="checkbox" name="isDefault" checked={addressForm.isDefault} onChange={handleAddressFieldChange} />
                  Set as my default delivery address
                </label>
              </div>
              {addressError && <p className="mb-0 mt-4 text-sm text-rose-700" role="alert">{addressError}</p>}
              {addressMessage && <p className="mb-0 mt-4 text-sm text-[#52604a]" role="status">{addressMessage}</p>}
              <div className="mt-4 flex flex-wrap gap-3">
                <button className="bg-[#1d211b] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#363b32]" type="submit">
                  {editingAddressId ? 'Save address' : 'Add address'}
                </button>
                {editingAddressId && (
                  <button className="border border-[#deded7] bg-white px-5 py-2.5 text-sm text-[#171714] hover:bg-[#f7f7f3]" type="button" onClick={resetAddressForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </AccountSection>

          <AccountSection
            id="payments"
            title="Payment Methods"
            description="Choose the payment option selected by default at checkout."
          >
            <fieldset className="m-0 grid gap-3 border-0 p-0 sm:grid-cols-3">
              <legend className="sr-only">Preferred payment method</legend>
              {paymentMethods.map((method) => (
                <label
                  className={`flex min-h-12 cursor-pointer items-center gap-2 border px-3 py-3 text-sm transition-colors ${preferredPaymentMethod === method ? 'border-[#1d211b] bg-[#f7f7f3]' : 'border-[#deded7] bg-white'}`}
                  key={method}
                >
                  <input
                    className="accent-[#1d211b]"
                    type="radio"
                    name="preferredPaymentMethod"
                    value={method}
                    checked={preferredPaymentMethod === method}
                    onChange={() => savePaymentPreference(method)}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </fieldset>
            <p className="mb-0 mt-4 text-xs leading-5 text-[#77796f]">
              This demo saves only your preferred option. It does not collect card details or UPI credentials.
            </p>
            {paymentMessage && <p className="mb-0 mt-3 text-sm text-[#52604a]" role="status">{paymentMessage}</p>}
          </AccountSection>

          <AccountSection
            id="password"
            title="Change Password"
            description="Choose a new password of at least 8 characters."
          >
            <form className="grid gap-4 sm:max-w-xl" onSubmit={savePassword}>
              <label className="text-sm font-medium text-[#171714]">
                Current password
                <input className={inputClass} type="password" name="currentPassword" autoComplete="current-password" required value={passwordForm.currentPassword} onChange={handlePasswordFieldChange} />
              </label>
              <label className="text-sm font-medium text-[#171714]">
                New password
                <input className={inputClass} type="password" name="newPassword" autoComplete="new-password" minLength={8} required value={passwordForm.newPassword} onChange={handlePasswordFieldChange} />
              </label>
              <label className="text-sm font-medium text-[#171714]">
                Confirm new password
                <input className={inputClass} type="password" name="confirmPassword" autoComplete="new-password" minLength={8} required value={passwordForm.confirmPassword} onChange={handlePasswordFieldChange} />
              </label>
              {passwordError && <p className="m-0 text-sm text-rose-700" role="alert">{passwordError}</p>}
              {passwordMessage && <p className="m-0 text-sm text-[#52604a]" role="status">{passwordMessage}</p>}
              <button className="w-fit bg-[#1d211b] px-5 py-2.5 text-sm text-white transition-colors hover:bg-[#363b32]" type="submit">
                Update password
              </button>
            </form>
          </AccountSection>

          <AccountSection
            id="settings"
            title="Account Settings"
            description="Manage how this browser keeps you signed in."
          >
            <label className="flex items-start gap-3 text-sm text-[#171714]">
              <input
                className="mt-1 accent-[#1d211b]"
                type="checkbox"
                checked={Boolean(user.rememberMe)}
                onChange={changeRememberMe}
              />
              <span>
                Keep me signed in on this device
                <span className="mt-1 block text-xs leading-5 text-[#77796f]">
                  Turning this off stores your sign-in only for the current browser session.
                </span>
              </span>
            </label>
            {settingsMessage && <p className="mb-0 mt-3 text-sm text-[#52604a]" role="status">{settingsMessage}</p>}
          </AccountSection>

          <AccountSection id="logout" title="Logout" description="Sign out of your VERA account on this device.">
            <button
              className="border border-[#deded7] bg-white px-5 py-2.5 text-sm text-[#171714] transition-colors hover:bg-[#f7f7f3]"
              type="button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </AccountSection>
        </div>
      </div>
    </main>
  )
}

export default Profile
