import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

export default function Login() {
  const { login } = useApp()
  const isDev = typeof import.meta !== 'undefined' && Boolean(import.meta.env && import.meta.env.DEV)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const nav = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    // You may need to update your login logic to accept password
    const res = login(email, password)
    if (!res.ok) setError('User not found or wrong password')
    else nav('/')
  }

  function quickLogin(emailVal, passwordVal) {
    const res = login(emailVal, passwordVal)
    if (!res.ok) setError('Quick login failed')
    else nav('/')
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-3">Login</h2>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
        <label className="text-sm">Email</label>
        <input className="w-full border px-2 py-1 rounded mb-2" value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        <label className="text-sm">Password</label>
        <input className="w-full border px-2 py-1 rounded mb-2" value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
  {error && <div className="text-red-600 mb-2">{error}</div>}
  <button className="px-3 py-1 bg-orange-500 text-white rounded">Login</button>
  {isDev && (
    <>
      <div className="mt-3 text-sm text-gray-600">
        Demo credentials (dev only): <br />
        User: <strong>alice@abu.edu.ng</strong> / <code>alice123</code> <br />
        Admin: <strong>admin2@abu.edu.ng</strong> / <code>admin2pass</code>
      </div>

      <div className="mt-3 flex gap-2">
        <button type="button" onClick={()=>quickLogin('alice@abu.edu.ng','alice123')} className="px-3 py-1 bg-green-600 text-white rounded text-sm">Quick Login: User</button>
        <button type="button" onClick={()=>quickLogin('admin2@abu.edu.ng','admin2pass')} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Quick Login: Admin</button>
      </div>
    </>
  )}
  <a href="/" className="block text-center mt-2 px-3 py-1 bg-orange-500 text-white rounded">Go Back Home</a>
      </form>
    </div>
  )
}
