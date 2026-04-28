import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Navbar from './Navbar'
import Footer from './Footer'

const Cart = () => {
  const { cartItems, cartCount, removeFromCart, updateQuantity, checkoutCart } = useCart()

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.bookId?.price) || 0
    return sum + price * (item.quantity || 1)
  }, 0)

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-10 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Cart ({cartCount})</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
              <Link to="/course" className="btn btn-primary">
                Browse Books
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item._id} className="bg-black rounded-lg shadow p-4 flex items-center gap-4">
                    <img
                      src={item.bookId?.image || ''}
                      alt={item.bookId?.bookName}
                      className="w-20 h-24 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.bookId?.bookName}</h3>
                      <p className="text-gray-600 text-sm">{item.bookId?.title}</p>
                      <p className="text-primary font-bold mt-1">₹{item.bookId?.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => updateQuantity(item.bookId._id, (item.quantity || 1) - 1)}
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity || 1}</span>
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => updateQuantity(item.bookId._id, (item.quantity || 1) + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="btn btn-sm btn-error btn-outline"
                      onClick={() => removeFromCart(item.bookId._id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-primary">₹{totalPrice.toFixed(2)}</span>
                </div>
                <button className="btn btn-primary w-full" onClick={checkoutCart}>
                  Place Order
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Cart

