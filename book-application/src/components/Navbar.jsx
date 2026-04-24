import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import userLogo from '../img/user-profile-logo.jpg'
import CourseData from '../DB/CourseData.json'
import List from '../DB/List.json'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, user, logout, openAuthModal } = useAuth();
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const allBooks = [...CourseData, ...List];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 0) {
      const filtered = allBooks.filter((book) =>
        book.name.toLowerCase().includes(query.toLowerCase()) ||
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        (book.author && book.author.toLowerCase().includes(query.toLowerCase()))
      );
      setSuggestions(filtered.slice(0, 6));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (bookId) => {
    setSearchQuery('');
    setShowSuggestions(false);
    navigate(`/book/${bookId}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSuggestionClick(suggestions[0].id);
    }
  };

  return (
    <div>
      <div className={`navbar bg-taupe-700 ${isScrolled ? 'shadow-lg backdrop-blur-sm' : 'shadow-sm'} fixed top-0 z-50 w-full `}>
        <div className="flex-none">
          <Link to="/" className="btn btn-ghost text-xl">Book Store</Link>
        </div>
        <div className="flex-1 px-2 mx-2">
          <ul className="menu menu-horizontal">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/course">Courses</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="flex gap-2 items-center">
          {/* Search with suggestions */}
          <div className="relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search books..."
                className="input input-bordered w-32 md:w-64"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => searchQuery.trim().length > 0 && setShowSuggestions(true)}
              />
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
                {suggestions.map((book) => (
                  <div
                    key={book.id}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-blue-50 cursor-pointer transition"
                    onClick={() => handleSuggestionClick(book.id)}
                  >
                    <img
                      src={book.image}
                      alt={book.name}
                      className="w-10 h-14 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate text-sm">{book.name}</p>
                      <p className="text-xs text-gray-500 truncate">{book.title}</p>
                    </div>
                    <span className="text-xs font-medium text-blue-600 shrink-0">
                      {book.priceInr || (book.price === 0 ? 'Free' : `₹${book.price}`)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {showSuggestions && searchQuery.trim().length > 0 && suggestions.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 p-4 text-center z-50">
                <p className="text-gray-500 text-sm">No books found matching "{searchQuery}"</p>
              </div>
            )}
          </div>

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
                  {user?.name || 'User'}
                </li>
                <li>
                  <Link to="/profile" className="justify-between">
                    Profile
                    <span className="badge">New</span>
                  </Link>
                </li>
                <li><a>Settings</a></li>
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
