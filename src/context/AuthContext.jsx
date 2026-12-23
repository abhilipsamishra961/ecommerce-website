import { createContext, useEffect, useState } from 'react'
import { paymentMethods } from '../data/paymentMethods.js'

const ACCOUNTS_STORAGE_KEY = 'vera-demo-accounts'
const AUTH_STORAGE_KEY = 'vera-auth-user'
const PASSWORD_HASH_ITERATIONS = 210000

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null)

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function hexToBytes(hex) {
  return new Uint8Array(hex.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)))
}

async function hashPassword(password, saltHex) {
  if (!window.crypto?.subtle) {
    throw new Error('Secure password hashing is unavailable in this browser.')
  }

  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const hash = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations: PASSWORD_HASH_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256,
  )

  return bytesToHex(new Uint8Array(hash))
}

function readAccounts() {
  const storedAccounts = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY)
  if (storedAccounts === null) return []

  const accounts = JSON.parse(storedAccounts)
  if (!Array.isArray(accounts)) {
    throw new Error('Saved demo account data is invalid. Clear this site’s demo account data and try again.')
  }
  return accounts
}

function readStoredUser() {
  const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY)
    || window.sessionStorage.getItem(AUTH_STORAGE_KEY)
  return storedUser === null ? null : JSON.parse(storedUser)
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  useEffect(() => {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY)
    if (!user) return

    const storage = user.rememberMe ? window.localStorage : window.sessionStorage
    storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  }, [user])

  async function register({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = readAccounts()
    if (accounts.some((account) => account.email === normalizedEmail)) {
      throw new Error('An account with this email already exists. Please log in instead.')
    }

    const salt = window.crypto.getRandomValues(new Uint8Array(16))
    const saltHex = bytesToHex(salt)
    const account = {
      id: bytesToHex(window.crypto.getRandomValues(new Uint8Array(16))),
      name: name.trim(),
      email: normalizedEmail,
      salt: saltHex,
      passwordHash: await hashPassword(password, saltHex),
      addresses: [],
      preferredPaymentMethod: paymentMethods[0],
    }
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([...accounts, account]))

    const authenticatedUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      rememberMe: true,
      addresses: account.addresses,
      preferredPaymentMethod: account.preferredPaymentMethod,
    }
    setUser(authenticatedUser)
    return authenticatedUser
  }

  async function login({ email, password, rememberMe }) {
    const normalizedEmail = email.trim().toLowerCase()
    const account = readAccounts().find((savedAccount) => savedAccount.email === normalizedEmail)
    const invalidCredentialsMessage = "Email or password is incorrect. If you haven't created an account in this browser, sign up first."
    if (!account) throw new Error(invalidCredentialsMessage)

    const candidateHash = await hashPassword(password, account.salt)
    if (candidateHash !== account.passwordHash) {
      throw new Error(invalidCredentialsMessage)
    }

    const authenticatedUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      rememberMe,
      addresses: account.addresses || [],
      preferredPaymentMethod: paymentMethods.includes(account.preferredPaymentMethod)
        ? account.preferredPaymentMethod
        : paymentMethods[0],
    }
    setUser(authenticatedUser)
    return authenticatedUser
  }

  function persistAccountUpdates(updates) {
    if (!user) throw new Error('You must be logged in to update your account.')

    const accounts = readAccounts()
    const accountIndex = accounts.findIndex((account) => account.id === user.id)
    if (accountIndex === -1) throw new Error('Your saved account could not be found.')

    const updatedAccount = { ...accounts[accountIndex], ...updates }
    accounts[accountIndex] = updatedAccount
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
    return updatedAccount
  }

  function updateProfile({ name, email }) {
    const normalizedName = name.trim()
    const normalizedEmail = email.trim().toLowerCase()
    if (!normalizedName) throw new Error('Enter your full name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      throw new Error('Enter a valid email address.')
    }

    const accounts = readAccounts()
    if (accounts.some((account) => (
      account.id !== user?.id && account.email === normalizedEmail
    ))) {
      throw new Error('An account with this email already exists.')
    }

    persistAccountUpdates({ name: normalizedName, email: normalizedEmail })
    setUser((currentUser) => currentUser
      ? { ...currentUser, name: normalizedName, email: normalizedEmail }
      : currentUser)
  }

  async function changePassword({ currentPassword, newPassword }) {
    if (newPassword.length < 8) throw new Error('Your new password must be at least 8 characters.')

    const accounts = readAccounts()
    const accountIndex = accounts.findIndex((account) => account.id === user?.id)
    if (accountIndex === -1) throw new Error('Your saved account could not be found.')

    const account = accounts[accountIndex]
    const currentHash = await hashPassword(currentPassword, account.salt)
    if (currentHash !== account.passwordHash) throw new Error('Your current password is incorrect.')

    const saltHex = bytesToHex(window.crypto.getRandomValues(new Uint8Array(16)))
    const passwordHash = await hashPassword(newPassword, saltHex)
    accounts[accountIndex] = { ...account, salt: saltHex, passwordHash }
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
  }

  function updateAddresses(addresses) {
    if (!Array.isArray(addresses)) throw new TypeError('Saved addresses must be provided as a list.')
    persistAccountUpdates({ addresses })
    setUser((currentUser) => currentUser ? { ...currentUser, addresses } : currentUser)
  }

  function setPreferredPaymentMethod(method) {
    if (!paymentMethods.includes(method)) throw new RangeError('Choose a supported payment method.')
    persistAccountUpdates({ preferredPaymentMethod: method })
    setUser((currentUser) => currentUser
      ? { ...currentUser, preferredPaymentMethod: method }
      : currentUser)
  }

  function updateRememberMe(rememberMe) {
    if (typeof rememberMe !== 'boolean') throw new TypeError('Remember me must be enabled or disabled.')
    setUser((currentUser) => currentUser ? { ...currentUser, rememberMe } : currentUser)
  }

  function logout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      register,
      signup: register,
      login,
      logout,
      updateProfile,
      changePassword,
      updateAddresses,
      setPreferredPaymentMethod,
      updateRememberMe,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthProvider }
