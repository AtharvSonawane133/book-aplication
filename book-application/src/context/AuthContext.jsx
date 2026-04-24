import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authModalTab, setAuthModalTab] = useState('login')

  useEffect(() => {
    const storedUser = localStorage.getItem('bookstore_user')
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser(parsed)
        setIsAuthenticated(true)
      } catch {
        localStorage.removeItem('bookstore_user')
      }
    }
  }, [])

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('bookstore_users') || '[]')
        const found = users.find((u) => u.email === email && u.password === password)
        if (found) {
          const { password, ...safeUser } = found
          setUser(safeUser)
          setIsAuthenticated(true)
          localStorage.setItem('bookstore_user', JSON.stringify(safeUser))
          resolve(safeUser)
        } else {
          reject(new Error('Invalid email or password'))
        }
      }, 500)
    })
  }

  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('bookstore_users') || '[]')
        if (users.find((u) => u.email === email)) {
          reject(new Error('User already exists with this email'))
          return
        }
        const newUser = { id: Date.now(), name, email, password }
        users.push(newUser)
        localStorage.setItem('bookstore_users', JSON.stringify(users))
        const { password: _, ...safeUser } = newUser
        setUser(safeUser)
        setIsAuthenticated(true)
        localStorage.setItem('bookstore_user', JSON.stringify(safeUser))
        resolve(safeUser)
      }, 500)
    })
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('bookstore_user')
  }

  const openAuthModal = (tab = 'login') => {
    setAuthModalTab(tab)
    setShowAuthModal(true)
  }

  const closeAuthModal = () => {
    setShowAuthModal(false)
  }

  // Track book view in browsing history
  const addToHistory = (bookId) => {
    if (!user) return
    const key = `bookstore_history_${user.id}`
    const history = JSON.parse(localStorage.getItem(key) || '[]')
    const newEntry = { bookId, date: new Date().toISOString(), type: 'view' }
    const filtered = history.filter((h) => h.bookId !== bookId)
    filtered.unshift(newEntry)
    const trimmed = filtered.slice(0, 50)
    localStorage.setItem(key, JSON.stringify(trimmed))
  }

  // Track book purchase
  const addPurchase = (bookId) => {
    if (!user) return
    const key = `bookstore_purchases_${user.id}`
    const purchases = JSON.parse(localStorage.getItem(key) || '[]')
    const newEntry = { bookId, date: new Date().toISOString(), type: 'purchase' }
    purchases.unshift(newEntry)
    localStorage.setItem(key, JSON.stringify(purchases))
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        signup,
        logout,
        showAuthModal,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        setAuthModalTab,
        addToHistory,
        addPurchase,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
