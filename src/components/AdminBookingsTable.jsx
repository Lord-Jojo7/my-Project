import React from 'react'
import { useApp } from '../contexts/AppContext'

export default function AdminBookingsTable() {
  const { bookings, facilities, users, currentUser, approveBooking, rejectBooking } = useApp()
  if (!currentUser || (currentUser.role !== 'admin1' && currentUser.role !== 'admin2')) return null

  const getFacility = id => facilities.find(f => f.id === id)
  const getUser = id => users.find(u => u.id === id)

  // Filter bookings for each admin role
  let visibleBookings = bookings
  if (currentUser.role === 'admin1') {
    visibleBookings = bookings.filter(b => b.admin1Status === 'pending')
  } else if (currentUser.role === 'admin2') {
    visibleBookings = bookings.filter(b => b.admin1Status === 'approved' && b.admin2Status === 'pending')
  }

  return (
    <div className="bg-white p-3 rounded shadow overflow-x-auto">
      <h3 className="font-semibold mb-2">Booking Requests</h3>
      {visibleBookings.length === 0 ? (
        <div className="text-sm text-gray-600">No booking requests to review.</div>
      ) : (
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Facility</th>
              <th className="p-2 text-left">User</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Time</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleBookings.map(b => {
              const facility = getFacility(b.facilityId)
              const user = getUser(b.userId)
              return (
                <tr key={b.id} className="border-b">
                  <td className="p-2">
                    <div className="font-semibold">{facility?.name || 'N/A'}</div>
                    <div className="text-xs text-gray-500">{facility?.type || ''} • {facility?.location || ''}</div>
                  </td>
                  <td className="p-2">
                    <div>{user?.name || 'N/A'}</div>
                    <div className="text-xs text-gray-500">{user?.email || ''}</div>
                  </td>
                  <td className="p-2">{b.date}</td>
                  <td className="p-2">{b.startTime} - {b.endTime}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${b.status === 'approved' ? 'bg-green-100 text-green-700' : b.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{b.status}</span>
                  </td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <button onClick={() => approveBooking(b.id)} className="px-2 py-1 bg-green-600 text-white rounded text-xs">Approve</button>
                      <button onClick={() => rejectBooking(b.id)} className="px-2 py-1 bg-red-600 text-white rounded text-xs">Reject</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}