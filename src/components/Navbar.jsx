import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

export default function Navbar() {
  const { currentUser, logout } = useApp()
  const nav = useNavigate()

  function handleLogout() {
    logout()
    nav('/')
  }

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-bold text-xl">ABU Zaria Facilities</Link>
          <Link to="/facilities" className="text-sm text-gray-600">Facilities</Link>
          <Link to="/bookings" className="text-sm text-gray-600">Bookings</Link>
          {currentUser && (currentUser.role === 'admin1' || currentUser.role === 'admin2') && (
            <Link to="/admin" className="text-sm text-gray-600">Admin Dashboard</Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          {currentUser ? (
            <>
              <span className="text-sm">{currentUser.name}</span>
              <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 bg-blue-500 text-white rounded text-sm">Login</Link>
              <Link to="/register" className="px-3 py-1 border rounded text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
