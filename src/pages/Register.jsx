import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

export default function Register() {
  const { register } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const nav = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    // You may need to update your register logic to accept phone and password
    const res = register(name, email, phone, password)
    if (!res.ok) setError(res.message)
    else nav('/')
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-3">Create Account</h2>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
        <label className="text-sm">Name</label>
        <input className="w-full border px-2 py-1 rounded mb-2" value={name} onChange={e=>setName(e.target.value)} required />
        <label className="text-sm">Email</label>
        <input className="w-full border px-2 py-1 rounded mb-2" value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        <label className="text-sm">Phone Number</label>
        <input className="w-full border px-2 py-1 rounded mb-2" value={phone} onChange={e=>setPhone(e.target.value)} type="tel" required />
        <label className="text-sm">Password</label>
        <input className="w-full border px-2 py-1 rounded mb-2" value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
  {error && <div className="text-red-600 mb-2">{error}</div>}
  <button className="px-3 py-1 bg-orange-500 text-white rounded">Create Account</button>
  <a href="/" className="block text-center mt-2 px-3 py-1 bg-orange-500 text-white rounded">Go Back Home</a>
      </form>
    </div>
  )
}
