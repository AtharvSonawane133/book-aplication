import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authModalTab, setAuthModalTab] = useState('login')

  useEffect(() => {
    const storedUser = localStorage.getItem('bookstore_user')
    const storedToken = localStorage.getItem('bookstore_token')
    if (storedUser && storedToken) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser(parsed)
        setIsAuthenticated(true)
        axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
      } catch {
        localStorage.removeItem('bookstore_user')
        localStorage.removeItem('bookstore_token')
      }
    }
  }, [])

  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:4000/api/users/login', { email, password })
      const { token, user: userData } = res.data
      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem('bookstore_user', JSON.stringify(userData))
      localStorage.setItem('bookstore_token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      return userData
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Login failed')
    }
  }

  const signup = async (name, email, password) => {
    try {
      const res = await axios.post('http://localhost:4000/api/users/signup', {
        fullName: name,
        email,
        password
      })
      const { token, user: userData } = res.data
      setUser(userData)
      setIsAuthenticated(true)
      localStorage.setItem('bookstore_user', JSON.stringify(userData))
      localStorage.setItem('bookstore_token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      return userData
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Signup failed')
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('bookstore_user')
    localStorage.removeItem('bookstore_token')
    delete axios.defaults.headers.common['Authorization']
  }

  const openAuthModal = (tab = 'login') => {
    setAuthModalTab(tab)
    setShowAuthModal(true)
  }

  const closeAuthModal = () => {
    setShowAuthModal(false)
  }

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

