import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth()
  const [cartItems, setCartItems] = useState([])
  const [cartCount, setCartCount] = useState(0)

  const fetchCart = async () => {
    if (!isAuthenticated) {
      setCartItems([])
      setCartCount(0)
      return
    }
    try {
      const res = await axios.get('http://localhost:4000/api/cart')
      setCartItems(res.data)
      setCartCount(res.data.reduce((sum, item) => sum + (item.quantity || 1), 0))
    } catch (error) {
      console.log('Cart fetch error:', error)
    }
  }

  useEffect(() => {
    fetchCart()
  }, [isAuthenticated])

  const addToCart = async (bookId) => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart')
      return false
    }
    try {
      await axios.post('http://localhost:4000/api/cart/add', { bookId })
      await fetchCart()
      return true
    } catch (error) {
      console.log('Add to cart error:', error)
      alert('Failed to add to cart')
      return false
    }
  }

  const removeFromCart = async (bookId) => {
    try {
      await axios.delete(`http://localhost:4000/api/cart/remove/${bookId}`)
      await fetchCart()
    } catch (error) {
      console.log('Remove from cart error:', error)
    }
  }

  const updateQuantity = async (bookId, quantity) => {
    try {
      await axios.put('http://localhost:4000/api/cart/update', { bookId, quantity })
      await fetchCart()
    } catch (error) {
      console.log('Update quantity error:', error)
    }
  }

  const checkoutCart = async () => {
    if (!cartItems.length) return
    try {
      await Promise.all(
        cartItems.map((item) =>
          axios.post('http://localhost:4000/api/purchase/buy', { bookId: item.bookId._id })
        )
      )
      await fetchCart()
      alert('Your order has been placed successfully!')
    } catch (error) {
      console.log('Checkout error:', error)
      alert('Checkout failed. Please try again.')
    }
  }

  const clearCart = () => {
    setCartItems([])
    setCartCount(0)
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        checkoutCart,
        clearCart,
        fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

