import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Facilities from './pages/Facilities'
import FacilityDetail from './pages/FacilityDetail'
import Bookings from './pages/Bookings'
import Admin from './pages/Admin'
// ...existing code...
import Register from './pages/Register'
import Login from './pages/Login'
import { AppProvider, useApp } from './contexts/AppContext'

function AppRoutes() {
  const { currentUser } = useApp()
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/facilities" element={<Facilities />} />
      <Route path="/facilities/:id" element={<FacilityDetail />} />
      <Route path="/bookings" element={currentUser ? <Bookings /> : <Navigate to="/register" />} />
      <Route path="/admin/*" element={<Admin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="container mx-auto px-4 py-8 flex-1">
            <AppRoutes />
          </main>
          <footer className="bg-white border-t py-4 text-center">© ABU Zaria Facilities</footer>
        </div>
      </BrowserRouter>
    </AppProvider>
  )
}
