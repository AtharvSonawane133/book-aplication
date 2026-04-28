import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import userLogo from '../img/user-profile-logo.jpg'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, user, logout, openAuthModal } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1)

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/books')
        setBooks(res.data || [])
      } catch (error) {
        console.error('Search suggestions failed', error)
      }
    }
    fetchBooks()
  }, [])

  const updateSuggestions = (value) => {
    const query = value.trim().toLowerCase()
    if (!query) {
      setSuggestions([])
      setActiveSuggestionIndex(-1)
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

    setSuggestions(filtered.slice(0, 6))
    setActiveSuggestionIndex(filtered.length > 0 ? 0 : -1)
  }

  const selectSuggestion = (book) => {
    navigate(`/book/${book._id}`)
    setSearchQuery('')
    setSuggestions([])
    setShowSuggestions(false)
    setActiveSuggestionIndex(-1)
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    updateSuggestions(value)
    setShowSuggestions(!!value.trim())
  };

  const handleInputKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveSuggestionIndex((prev) => (prev + 1) % suggestions.length)
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveSuggestionIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1))
    }

    if (e.key === 'Enter') {
      if (activeSuggestionIndex >= 0 && suggestions[activeSuggestionIndex]) {
        e.preventDefault()
        selectSuggestion(suggestions[activeSuggestionIndex])
      }
    }

    if (e.key === 'Escape') {
      setShowSuggestions(false)
      setActiveSuggestionIndex(-1)
    }
  }

  const navigateToSearch = (term) => {
    const trimmedQuery = term.trim()
    if (!trimmedQuery) return
    navigate(`/course?search=${encodeURIComponent(trimmedQuery)}`)
    setSearchQuery('')
    setSuggestions([])
    setShowSuggestions(false)
    setActiveSuggestionIndex(-1)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigateToSearch(searchQuery)
  };

  return (
    <div>
      <div className={`navbar bg-base-100 ${isScrolled ? 'shadow-lg backdrop-blur-sm' : 'shadow-sm'} fixed top-0 z-50 w-full`}>
        <div className="flex-none">
          <Link to="/" className="btn btn-ghost text-xl">Book Store</Link>
        </div>
        <div className="flex-1 px-2 mx-2">
          <ul className="menu menu-horizontal">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/course">Course</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="flex gap-2 items-center">
          {/* Search */}
          <div className="relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search courses..."
                className="input input-bordered w-32 md:w-64"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(!!searchQuery.trim())}
                onKeyDown={handleInputKeyDown}
                aria-autocomplete="list"
                aria-controls="search-suggestions"
                aria-expanded={showSuggestions}
              />
            </form>
            {showSuggestions && suggestions.length > 0 && (
              <div id="search-suggestions" role="listbox" className="absolute right-0 left-0 mt-1 bg-white border-2 border-black rounded-lg shadow-xl z-50 overflow-hidden">
                {suggestions.map((book, index) => (
                  <button
                    key={book._id}
                    type="button"
                    role="option"
                    aria-selected={activeSuggestionIndex === index}
                    className={`w-full text-left px-4 py-3 hover:bg-gray-100 ${activeSuggestionIndex === index ? 'bg-blue-100' : ''}`}
                    onMouseDown={() => selectSuggestion(book)}
                  >
                    <div className="font-semibold text-sm text-black">{book.bookName}</div>
                    <div className="text-xs text-gray-700">{book.author} · {book.category}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="btn btn-ghost btn-circle relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="dropdown dropdown-end">
              <div
                role="button"
                className="btn btn-ghost btn-circle avatar"
                tabIndex={0}
              >
                <div className="w-10 rounded-full">
                  <img alt="User Profile" src={userLogo} />
                </div>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li className="px-4 py-2 font-semibold text-gray-700">
                  {user?.fullName || 'User'}
                </li>
                <li>
                  <Link to="/profile" className="justify-between">
                    Profile
                    <span className="badge">New</span>
                  </Link>
                </li>
                <li><Link to="/cart">My Cart</Link></li>
                <li><button onClick={logout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <div className="flex gap-2">
              <button className="btn btn-sm btn-ghost" onClick={() => openAuthModal('login')}>
                Login
              </button>
              <button className="btn btn-sm btn-primary" onClick={() => openAuthModal('signup')}>
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;

