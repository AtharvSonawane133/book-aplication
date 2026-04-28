import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Navbar from './Navbar'
import Footer from './Footer'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Course = () => {
  const { addToCart } = useCart()
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  }

  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const location = useLocation()

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/books')
        setBooks(res.data)
      } catch (error) {
        console.log(error)
      }
    }
    getBooks()
  }, [])

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search)
    const query = searchParams.get('search')?.toLowerCase().trim() || ''
    if (!query) {
      setFilteredBooks(books)
      return
    }

    const filtered = books.filter((book) => {
      return (
        book.bookName?.toLowerCase().includes(query) ||
        book.title?.toLowerCase().includes(query) ||
        book.author?.toLowerCase().includes(query) ||
        book.category?.toLowerCase().includes(query)
      )
    })
    setFilteredBooks(filtered)
  }, [books, location.search])

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-10">
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-10">
          <div className="mb-6 text-center">
            <h1 className="text-4xl font-bold mb-2">Our Books</h1>
            <span className="text-gray-600">
              Explore our complete collection of books with prices in Indian Rupees.
            </span>
          </div>

          <div className="slider-container">
            {filteredBooks.length > 0 ? (
              <Slider {...settings}>
                {filteredBooks.map((book) => (
                  <div key={book._id} className="px-2">
                    <div className="card bg-base-100 shadow-xl border hover:shadow-2xl transition-shadow cursor-pointer">
                      <Link to={`/book/${book._id}`} className="block">
                        <figure>
                          <img
                            src={book.image}
                            alt={book.bookName}
                            className="h-48 w-full object-cover"
                          />
                        </figure>
                      </Link>
                      <div className="card-body p-4">
                        <h3 className="card-title text-lg font-semibold">{book.bookName}</h3>
                        <p className="text-sm text-gray-600">{book.title}</p>
                        <p className="text-xs text-gray-500 mt-1">by {book.author || 'Unknown'}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-lg font-bold text-primary">₹{book.price}</span>
                          <span className="badge badge-primary hover:bg-cyan-800 cursor-pointer">
                            {book.category}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {book.rating || '4.0'} ★ · {book.pages || 0} pages · {book.language || 'English'}
                        </div>
                        <div className="mt-3">
                          <button
                            className="btn btn-sm btn-outline btn-primary w-full"
                            onClick={async (e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              await addToCart(book._id)
                            }}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            ) : (
              <p>No books available.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Course

