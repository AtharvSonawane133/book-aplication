import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from './Navbar'
import Footer from './Footer'
import CourseData from '../DB/CourseData.json'
import List from '../DB/List.json'

const BookDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, openAuthModal, addToHistory, addPurchase } = useAuth()

  const bookId = parseInt(id, 10)
  let book = CourseData.find((b) => b.id === bookId)

  if (!book) {
    book = List.find((b) => b.id === bookId)
  }

  useEffect(() => {
    if (book) {
      addToHistory(bookId)
    }
  }, [book, bookId, addToHistory])

  const handleBuy = () => {
    addPurchase(bookId)
    alert(`Thank you for purchasing: ${book.name}!`)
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
            Back to Courses
          </button>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-10 min-h-screen bg-gray-50">
        <div className="max-w-7xl container mx-auto md:px-20 px-4 py-10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <img
                src={book.image}
                alt={book.name}
                className="w-full rounded-xl shadow-xl object-cover"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h1 className="text-4xl font-bold mb-2 text-gray-800">{book.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{book.title}</p>

              {book.author && (
                <p className="text-lg text-gray-700 mb-2">
                  <span className="font-semibold">Author:</span> {book.author}
                </p>
              )}

              {book.priceInr && (
                <p className="text-3xl font-bold text-blue-600 mb-4">{book.priceInr}</p>
              )}

              {book.price !== undefined && !book.priceInr && (
                <p className="text-3xl font-bold text-blue-600 mb-4">
                  {book.price === 0 ? 'Free' : `₹${book.price}`}
                </p>
              )}

              <div className="flex flex-wrap gap-3 mb-6">
                {book.rating && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                    {book.rating} ★
                  </span>
                )}
                {book.pages && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200">
                    {book.pages} pages
                  </span>
                )}
                {book.language && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200">
                    {book.language}
                  </span>
                )}
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  book.category === 'free'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {book.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                {isAuthenticated ? (
                  <button
                    className="py-3 px-8 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-md"
                    onClick={handleBuy}
                  >
                    Buy Now
                  </button>
                ) : (
                  <button
                    className="py-3 px-8 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition shadow-md"
                    onClick={() => openAuthModal('login')}
                  >
                    Login to Buy
                  </button>
                )}
                <button
                  className="py-3 px-8 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-300 hover:bg-gray-50 transition"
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
