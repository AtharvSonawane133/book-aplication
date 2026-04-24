import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CourseData from '../DB/CourseData.json'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Course = () => {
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
            {CourseData.length > 0 ? (
              <Slider {...settings}>
                {CourseData.map((book) => (
                  <div key={book.id} className="px-2">
                    <Link to={`/book/${book.id}`} className="block">
                      <div className="card bg-base-100 shadow-xl border hover:shadow-2xl transition-shadow cursor-pointer">
                        <figure>
                          <img
                            src={book.image}
                            alt={book.name}
                            className="h-48 w-full object-cover"
                          />
                        </figure>
                        <div className="card-body p-4">
                          <h3 className="card-title text-lg font-semibold">{book.name}</h3>
                          <p className="text-sm text-gray-600">{book.title}</p>
                          <p className="text-xs text-gray-500 mt-1">by {book.author}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-bold text-primary">{book.priceInr}</span>
                            <span className="badge badge-primary hover:bg-cyan-800 cursor-pointer">
                              {book.category}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {book.rating} ★ · {book.pages} pages · {book.language}
                          </div>
                        </div>
                      </div>
                    </Link>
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
