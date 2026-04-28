import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Home from './Home/Home'
import Course from './components/Course'
import BookDetail from './components/BookDetail'
import ReadBook from './components/ReadBook'
import Cart from './components/Cart'
import About from './components/About'
import Contact from './components/Contact'
import Profile from './components/Profile'
import AuthModal from './components/AuthModal'

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AuthModal />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/course' element={<Course />} />
            <Route path='/book/:id' element={<BookDetail />} />
            <Route path='/read/:id' element={<ReadBook />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/profile' element={<Profile />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App

