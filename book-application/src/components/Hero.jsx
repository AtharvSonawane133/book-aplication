
import React from 'react'
import { useAuth } from '../context/AuthContext'
import heroBg from '../img/hero-img.jpg'

const Hero = () => {
  const { isAuthenticated, user, openAuthModal, logout } = useAuth()

  return (
    <div>
      <div
        className="hero min-h-screen"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="hero-overlay opacity-60"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold">Welcome to Book Store</h1>
            <p className="mb-5">
              Discover your next favorite book from thousands of titles across all genres. Fast delivery and great prices.
            </p>
            {isAuthenticated ? (
              <div className="space-y-3">
                <p className="text-xl font-semibold">Hello, {user?.fullName || 'Reader'}!</p>
                <button className="btn btn-outline btn-error" onClick={logout}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-4">Sign In to Explore</h3>
                <div className="space-y-3">
                  <button
                    className="btn btn-primary w-full"
                    onClick={() => openAuthModal('login')}
                  >
                    Login
                  </button>
                  <button
                    className="btn btn-outline btn-secondary w-full"
                    onClick={() => openAuthModal('signup')}
                  >
                    Create Account
                  </button>
                </div>
                <p className="text-xs mt-3 opacity-80">
                  Sign in required to purchase books.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
