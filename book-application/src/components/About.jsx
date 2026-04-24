import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const About = () => {
  return (
    <>
      <Navbar />
      <div className="pt-24 pb-10 min-h-screen bg-gray-50">
        <div className="max-w-7xl container mx-auto md:px-20 px-4 py-10">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-6">About Book Store</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              India's trusted online bookstore, delivering knowledge and stories to every corner of the country.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              At Book Store, we believe every Indian deserves access to quality literature at affordable prices.
              From the bustling streets of Mumbai to the serene valleys of Kashmir, we deliver books in English,
              Hindi, and regional languages to over 19,000 pin codes across India. Our mission is to promote
              reading culture among India's 1.4 billion people by making books accessible, affordable, and enjoyable.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-blue-600 text-white rounded-xl p-6 text-center">
              <h3 className="text-4xl font-bold">50,000+</h3>
              <p className="text-blue-100">Books Available</p>
            </div>
            <div className="bg-green-600 text-white rounded-xl p-6 text-center">
              <h3 className="text-4xl font-bold">19,000+</h3>
              <p className="text-green-100">PIN Codes Covered</p>
            </div>
            <div className="bg-orange-600 text-white rounded-xl p-6 text-center">
              <h3 className="text-4xl font-bold">10L+</h3>
              <p className="text-orange-100">Happy Readers</p>
            </div>
            <div className="bg-purple-600 text-white rounded-xl p-6 text-center">
              <h3 className="text-4xl font-bold">22+</h3>
              <p className="text-purple-100">Languages</p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Why Indian Readers Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🇮🇳</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Made for India</h3>
                <p className="text-gray-600">
                  Prices in INR, COD available, and content curated for Indian readers.
                  We understand the Indian reading palate.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🚚</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Free delivery on orders above ₹499. Express delivery to metro cities
                  within 2-3 days. Tier-2 and Tier-3 cities within 5-7 days.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Vast Collection</h3>
                <p className="text-gray-600">
                  From competitive exam prep (UPSC, JEE, NEET) to Indian mythology,
                  fiction, and self-help. We have books for every Indian reader.
                </p>
              </div>
            </div>
          </div>

          {/* Indian Authors */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Celebrating Indian Authors</h2>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-8">
              We take pride in promoting Indian literature. From classics by Rabindranath Tagore and Munshi Premchand
              to contemporary bestsellers by Chetan Bhagat, Amish Tripathi, and Sudha Murty — our collection
              celebrates India's rich literary heritage.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">Rabindranath Tagore</p>
                <p className="text-sm text-gray-500">Nobel Laureate</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">A.P.J. Abdul Kalam</p>
                <p className="text-sm text-gray-500">People's President</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">Sudha Murty</p>
                <p className="text-sm text-gray-500">Philanthropist & Author</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">Amish Tripathi</p>
                <p className="text-sm text-gray-500">Mythology Fiction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default About
