import React, { useRef, useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Link } from 'react-router-dom'
import AdminBookingsTable from '../components/AdminBookingsTable'

function ReceiptModal({ booking, facility, user, onClose }) {
  const cardRef = useRef();
  function handlePrint() {
    const printContents = cardRef.current.outerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Booking Receipt</title>
          <link href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.3/dist/tailwind.min.css" rel="stylesheet">
          <style>
            html, body { height: 100%; margin: 0; }
            body { background: #f3f4f6 !important; min-height: 100vh; display: flex; align-items: center; justify-content: center; }
            @media print { .no-print { display: none !important; } }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200 max-w-lg w-full relative" ref={cardRef}>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl no-print">×</button>
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-2 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2l4-4"></path>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"></circle>
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-1 tracking-tight">Booking Confirmed</h2>
          <div className="text-sm text-gray-500">ABU Zaria Sports Facilities</div>
        </div>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-lg text-gray-700">Facility</span>
            <span className="text-gray-900 font-medium">{facility?.name || ''}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-500">Date</span>
            <span className="font-medium text-gray-800">{booking.date}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-500">Time</span>
            <span className="font-medium text-gray-800">{booking.startTime} - {booking.endTime}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-500">Status</span>
            <span className="inline-block px-2 py-1 rounded bg-green-100 text-green-700 text-xs font-semibold">{booking.status}</span>
          </div>
        </div>
        <div className="mb-6">
          <div className="font-semibold text-lg text-gray-700 mb-1">Booked By</div>
          <div className="text-gray-900">{user?.name || ''}</div>
          <div className="text-xs text-gray-500">{user?.email || ''}</div>
        </div>
        <div className="text-xs text-gray-400 mt-6 text-center">Generated: {new Date().toLocaleString()}</div>
        <div className="mt-6 flex justify-center no-print">
          <button onClick={handlePrint} className="px-6 py-2 bg-green-600 text-white rounded text-lg">Print</button>
        </div>
      </div>
    </div>
  )
}


function BookingReceipt({ booking, facility, user, onShowReceipt }) {
  return (
    <div className="bg-white p-3 rounded shadow flex gap-3">
      {facility?.image && (
        <img src={facility.image} alt={facility.name} className="w-24 h-24 object-cover rounded" />
      )}
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-semibold">{facility?.name || 'Unknown facility'}</div>
            <div className="text-xs text-gray-500">{facility?.location || ''}</div>
          </div>
          <div className="text-xs text-gray-500">Status: {booking.status}</div>
        </div>

        <div className="text-sm mt-2">{booking.date} • {booking.startTime} - {booking.endTime}</div>
        {facility?.description && <div className="text-xs text-gray-600 mt-2">{facility.description.length > 120 ? facility.description.slice(0, 120) + '…' : facility.description}</div>}

        <div className="mt-3 flex gap-2 items-center">
         <Link to={`/facilities/${facility?.id}`} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">View Facility</Link>
          <button onClick={onShowReceipt} className="px-3 py-1 bg-gray-800 text-white rounded text-sm">Print</button>
        </div>
      </div>
    </div>
  )
}

export default function Bookings() {
  const { bookings, facilities, users, currentUser } = useApp()
  const my = bookings.filter(b => b.userId === currentUser?.id)
  const [modal, setModal] = useState(null)

  const isAdmin = currentUser && (currentUser.role === 'admin1' || currentUser.role === 'admin2')

  return (
    <div>
      {isAdmin && <AdminBookingsTable />}
      <h2 className="text-2xl font-bold mb-4">My Bookings {my.length > 0 && (<span className="text-sm text-gray-600">({my.length})</span>)}</h2>
      {!currentUser && (
        <div className="text-sm text-gray-600 mb-4">You need to <a href="/login" className="text-blue-600 underline">log in</a> to view your bookings.</div>
      )}
      <div className="mb-8">
        <h3 className="font-semibold mb-2">Want to see all facilities?</h3>
        <div className="text-sm text-gray-600">Visit the <a href="/facilities" className="text-blue-600 underline">Facilities</a> page to browse and book facilities.</div>
      </div>

      {currentUser && my.length === 0 && (
        <div className="text-sm text-gray-600">You haven't booked any facilities yet.<br />
          <a href="/facilities" className="inline-block mt-4 px-3 py-1 bg-orange-500 text-white rounded">Browse Facilities</a>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {my.map(b => (
          <BookingReceipt
            key={b.id}
            booking={b}
            facility={facilities.find(f=>f.id===b.facilityId)}
            user={users.find(u=>u.id===b.userId)}
            onShowReceipt={() => setModal({ booking: b, facility: facilities.find(f=>f.id===b.facilityId), user: users.find(u=>u.id===b.userId) })}
          />
        ))}
      </div>
      {modal && (
        <ReceiptModal
          booking={modal.booking}
          facility={modal.facility}
          user={modal.user}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
