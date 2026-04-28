import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import Navbar from './Navbar'
import Footer from './Footer'

const Profile = () => {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [purchases, setPurchases] = useState([])
  const [history, setHistory] = useState([])
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/')
      return
    }

    const fetchPurchases = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/purchase/my')
        setPurchases(
          (res.data || []).map((purchase) => ({
            ...purchase,
            type: 'purchase',
            book: purchase.bookId,
            date: purchase.createdAt || purchase.updatedAt || new Date().toISOString()
          }))
        )
      } catch (error) {
        console.error('Failed to load purchases', error)
      }
    }

    fetchPurchases()

    const storedHistory = JSON.parse(localStorage.getItem(`bookstore_history_${user?.id}`) || '[]')
    setHistory(storedHistory)
  }, [isAuthenticated, navigate, user?.id])

  if (!isAuthenticated) return null

  const totalSpent = purchases.reduce((sum, p) => sum + (parseFloat(p.book?.price) || 0), 0)
  const membershipDate = user?.id
    ? new Date(parseInt(user.id.substring(0, 8), 16) * 1000).toLocaleDateString('en-IN')
    : 'N/A'

  const getBookImage = (book) => book?.image || 'https://via.placeholder.com/150'

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-10 min-h-screen bg-gray-50">
        <div className="max-w-7xl container mx-auto md:px-20 px-4 py-10">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {user?.fullName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-800">{user?.fullName || 'User'}</h1>
                <p className="text-gray-600">{user?.email}</p>
                <div className="flex flex-wrap gap-3 mt-3 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Member since {membershipDate}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {purchases.length} Purchases
                  </span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                    {history.length} Books Viewed
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-gray-500 text-sm font-medium">Total Spent</h3>
              <p className="text-3xl font-bold text-gray-800 mt-1">₹{totalSpent}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-gray-500 text-sm font-medium">Books Purchased</h3>
              <p className="text-3xl font-bold text-gray-800 mt-1">{purchases.length}</p>
            </div>
            <div className="bg-white rounded-xl shadow p-6 text-center">
              <h3 className="text-gray-500 text-sm font-medium">Books Viewed</h3>
              <p className="text-3xl font-bold text-gray-800 mt-1">{history.length}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="flex border-b">
              <button
                className={`flex-1 py-3 text-center font-semibold transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button
                className={`flex-1 py-3 text-center font-semibold transition-colors ${
                  activeTab === 'purchases'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab('purchases')}
              >
                Purchase History
              </button>
              <button
                className={`flex-1 py-3 text-center font-semibold transition-colors ${
                  activeTab === 'history'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setActiveTab('history')}
              >
                Browsing History
              </button>
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
                  {purchases.length === 0 && history.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                      <p className="text-lg mb-2">No activity yet</p>
                      <p>Start exploring books and your activity will appear here.</p>
                      <button
                        onClick={() => navigate('/course')}
                        className="mt-4 py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                      >
                        Browse Books
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {[...purchases, ...history]
                        .sort((a, b) => new Date(b.date) - new Date(a.date))
                        .slice(0, 5)
                        .map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                            <img
                              src={getBookImage(item.book)}
                              alt={item.book?.bookName || item.book?.name}
                              className="w-12 h-16 object-cover rounded"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-gray-800">{item.book?.bookName || item.book?.name}</p>
                              <p className="text-sm text-gray-500">
                                {item.type === 'purchase' ? 'Purchased' : 'Viewed'} on{' '}
                                {new Date(item.date).toLocaleDateString('en-IN')}
                              </p>
                            </div>
                            {item.type === 'purchase' && (
                              <span className="text-green-600 font-semibold">
                                ₹{item.book?.price || 0}
                              </span>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}

              {/* Purchases Tab */}
              {activeTab === 'purchases' && (
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Your Purchases</h3>
                  {purchases.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                      <p className="text-lg mb-2">No purchases yet</p>
                      <p>You haven't purchased any books yet.</p>
                      <button
                        onClick={() => navigate('/course')}
                        className="mt-4 py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                      >
                        Shop Now
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {purchases.map((purchase, idx) => (
                        <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                          <img
                            src={getBookImage(purchase.book)}
                            alt={purchase.book?.bookName || purchase.book?.name}
                            className="w-20 h-28 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-800">{purchase.book?.bookName || purchase.book?.name}</h4>
                            <p className="text-sm text-gray-600">{purchase.book?.title}</p>
                            <p className="text-sm text-gray-500 mt-1">Author: {purchase.book?.author || 'Unknown'}</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-green-600 font-bold text-lg">
                                {purchase.book?.priceInr || `₹${purchase.book?.price || 0}`}
                              </span>
                              <span className="text-xs text-gray-400">
                                {new Date(purchase.date).toLocaleDateString('en-IN')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Books You've Viewed</h3>
                  {history.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                      <p className="text-lg mb-2">No browsing history</p>
                      <p>Books you view will appear here.</p>
                      <button
                        onClick={() => navigate('/course')}
                        className="mt-4 py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                      >
                        Explore Books
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {history.map((h, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-50 rounded-lg overflow-hidden border border-gray-100 cursor-pointer hover:shadow-md transition"
                          onClick={() => navigate(`/book/${h.bookId}`)}
                        >
                          <img
                            src={getBookImage(h.book)}
                            alt={h.book?.name}
                            className="w-full h-40 object-cover"
                          />
                          <div className="p-3">
                            <h4 className="font-semibold text-gray-800 truncate">{h.book?.name}</h4>
                            <p className="text-xs text-gray-500 mt-1">
                              Viewed on {new Date(h.date).toLocaleDateString('en-IN')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Profile
