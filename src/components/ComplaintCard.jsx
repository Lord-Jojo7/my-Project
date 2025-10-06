import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'

export default function ComplaintCard() {
  const { currentUser, addComplaint } = useApp()
  const [text, setText] = useState('')
  const [msg, setMsg] = useState(null)

  if (!currentUser) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return setMsg({ type: 'error', text: 'Please enter a complaint' })
    const res = addComplaint(text.trim())
    if (!res.ok) setMsg({ type: 'error', text: res.message || 'Failed to submit' })
    else {
      setMsg({ type: 'success', text: 'Complaint submitted' })
      setText('')
    }
  }

  return (
    <div className="bg-white p-3 rounded shadow">
      <h3 className="font-semibold">Log a Complaint</h3>
      <div className="text-xs text-gray-600 mb-2">Submit an issue for admin review. Visible only when logged in.</div>
      <form onSubmit={handleSubmit} className="space-y-2">
        <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full border px-2 py-1 rounded" rows={3} placeholder="Describe your issue or complaint..." />
        {msg && <div className={msg.type === 'error' ? 'text-red-600' : 'text-green-700'}>{msg.text}</div>}
        <div className="flex justify-end">
          <button className="px-3 py-1 bg-orange-500 text-white rounded text-sm">Submit</button>
        </div>
      </form>
    </div>
  )
}
