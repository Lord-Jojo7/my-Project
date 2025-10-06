import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

export default function BookingForm({ facility }) {
  const { currentUser, addBooking } = useApp()
  const nav = useNavigate()
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  function addHourToTime(timeStr) {
    // timeStr: "HH:mm" -> returns "HH:mm" + 1 hour
    const [h, m] = timeStr.split(":").map(Number);
    let hour = h + 1;
    if (hour > 23) hour = 23;
    return `${hour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!currentUser) return nav('/register');
    // Combine date and startTime to get booking start
    const bookingStart = new Date(`${date}T${startTime}`);
    const now = new Date();
    const diffMs = bookingStart - now;
    if (diffMs < 24 * 60 * 60 * 1000) {
      setError('Bookings must be made at least 24 hours in advance.');
      setSuccess(null);
      return;
    }
    // Auto-set endTime to startTime + 1 hour if not set
    let finalEndTime = endTime;
    if (!endTime) finalEndTime = addHourToTime(startTime);
    const res = addBooking({ facilityId: facility.id, date, startTime, endTime: finalEndTime });
    if (!res.ok) setError(res.message);
    else {
      setSuccess('Booking created. Awaiting admin approval.');
      setError(null);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="text-sm">Date</label>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full border px-2 py-1 rounded" required />
        </div>
        <div>
          <label className="text-sm">Start Time</label>
          <input type="time" value={startTime} onChange={e=>setStartTime(e.target.value)} className="w-full border px-2 py-1 rounded" required />
        </div>
        <div>
          <label className="text-sm">End Time</label>
          <input type="time" value={endTime} onChange={e=>setEndTime(e.target.value)} className="w-full border px-2 py-1 rounded" required />
        </div>
      </div>

      {error && <div className="mt-3 text-red-600">{error}</div>}
      {success && <div className="mt-3 text-green-700">{success}</div>}

      <div className="mt-3 flex gap-2">
  <button className="px-4 py-2 bg-orange-500 text-white rounded">Request Booking</button>
      </div>
    </form>
  )
}
