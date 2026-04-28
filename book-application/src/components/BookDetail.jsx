import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import Navbar from './Navbar'
import Footer from './Footer'

const BookDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, openAuthModal, addToHistory } = useAuth()
  const { addToCart } = useCart()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/books/${id}`)
        setBook(res.data)
        if (res.data) {
          addToHistory(id)
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchBook()
  }, [id, addToHistory])

  const handleBuy = async () => {
    const success = await addToCart(book._id)
    if (success) {
      alert(`Thank you for your interest in: ${book.bookName}! Item has been added to your cart.`)
      navigate('/cart')
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center pt-24">
          <p className="text-xl">Loading...</p>
        </div>
        <Footer />
      </>
    )
  }

  if (!book) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center pt-24">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Book Not Found</h1>
          <button
            className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            onClick={() => navigate('/course')}
          >
            Back to Books
          </button>
        </div>
        <Footer />
      </>
    )
  }

  const isFree = book.category === 'free'

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-10 min-h-screen bg-gray-50">
        <div className="max-w-7xl container mx-auto md:px-20 px-4 py-10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <img
                src={book.image}
                alt={book.bookName}
                className="w-full rounded-xl shadow-xl object-cover"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h1 className="text-4xl font-bold mb-2 text-gray-800">{book.bookName}</h1>
              <p className="text-xl text-gray-600 mb-4">{book.title}</p>

              <p className="text-lg text-gray-700 mb-2">
                <span className="font-semibold">Author:</span> {book.author || 'Unknown'}
              </p>

              <p className="text-3xl font-bold text-blue-600 mb-4">
                {isFree ? 'Free' : `₹${book.price}`}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  {book.rating || '4.0'} ★
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200">
                  {book.pages || 0} pages
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200">
                  {book.language || 'English'}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  isFree
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {book.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                {isFree ? (
                  <button
                    className="py-3 px-8 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow-md"
                    onClick={() => navigate(`/read/${book._id}`)}
                  >
                    Read Online
                  </button>
                ) : (
                  <>
                    {isAuthenticated ? (
                      <>
                        <button
                          className="py-3 px-8 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-md"
                          onClick={handleBuy}
                        >
                          Buy Now
                        </button>
                        <button
                          className="py-3 px-8 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition shadow-md"
                          onClick={async () => await addToCart(book._id)}
                        >
                          Add to Cart
                        </button>
                      </>
                    ) : (
                      <button
                        className="py-3 px-8 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition shadow-md"
                        onClick={() => openAuthModal('login')}
                      >
                        Login to Buy
                      </button>
                    )}
                  </>
                )}
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-500"
                  onClick={() => navigate(-1)}
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default BookDetail

