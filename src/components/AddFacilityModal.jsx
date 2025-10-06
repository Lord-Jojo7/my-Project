import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'

export default function AddFacilityModal({ open, onClose }) {
  const { addFacility } = useApp()
  const [form, setForm] = useState({
    name: '',
    description: '',
    type: '',
    location: '',
    openTime: '06:00',
    closeTime: '19:00',
    image: '',
  })
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.type || !form.location) {
      setError('Name, type, and location are required.')
      return
    }
    addFacility(form)
    onClose()
  }

  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-lg p-6 w-full max-w-md">
        <h3 className="text-xl font-bold mb-4">Add Facility</h3>
        <form onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full mb-2 p-2 border rounded" />
          <input name="type" value={form.type} onChange={handleChange} placeholder="Type (e.g. Football)" className="w-full mb-2 p-2 border rounded" />
          <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="w-full mb-2 p-2 border rounded" />
          <input name="openTime" value={form.openTime} onChange={handleChange} placeholder="Open Time (e.g. 06:00)" className="w-full mb-2 p-2 border rounded" />
          <input name="closeTime" value={form.closeTime} onChange={handleChange} placeholder="Close Time (e.g. 19:00)" className="w-full mb-2 p-2 border rounded" />
          <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL (optional)" className="w-full mb-2 p-2 border rounded" />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full mb-2 p-2 border rounded" />
          {error && <div className="text-red-600 mb-2 text-sm">{error}</div>}
          <div className="flex gap-2 mt-4">
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Add</button>
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-400 text-white rounded">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
