import React, { useRef, useEffect } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'
import BookingForm from '../components/BookingForm'

export default function FacilityDetail() {
  const { id } = useParams()
  const loc = useLocation()
  const { facilities, bookings, users, currentUser } = useApp()
  const facility = facilities.find(f => f.id === id)
  const formRef = useRef(null)
  if (!facility) return <div>Facility not found<br /><a href="/" className="inline-block mt-4 px-3 py-1 bg-orange-500 text-white rounded">Go Back Home</a></div>

  const facilityBookings = bookings.filter(b => b.facilityId === id)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold">{facility.name}</h2>
        <p className="text-sm text-gray-600">{facility.description}</p>
        <div className="mt-4 space-y-2">
          <h3 className="font-semibold">Itinerary</h3>
          <div className="bg-white p-3 rounded shadow">
            {facilityBookings.length === 0 && <div className="text-sm text-gray-600">No bookings yet. Free to book.</div>}
            {facilityBookings.map(b => (
              <div key={b.id} className="border-b py-2 flex justify-between">
                <div>
                  <div className="text-sm">{b.date} • {b.startTime} - {b.endTime}</div>
                  <div className="text-xs text-gray-500">Status: {b.status}</div>
                </div>
                <div className="text-xs text-gray-500">By: {users.find(u=>u.id===b.userId)?.name || 'N/A'}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm">Hours</div>
            <div className="font-semibold">{facility.openTime} - {facility.closeTime}</div>
            {facility.outOfUse && <div className="mt-2 text-red-600">Out of use</div>}
          </div>

          {/* Only show booking form for non-admin users */}
          {!facility.outOfUse && (!currentUser || (currentUser.role !== 'admin1' && currentUser.role !== 'admin2')) && (
            <div ref={formRef} id="booking-form">
              <BookingForm facility={facility} />
            </div>
          )}
        </div>
      </aside>

      {/* Scroll-to-book handling */}
      {useEffect(() => {
        try {
          const hash = loc.hash || '';
          const params = new URLSearchParams(loc.search);
          const wantBook = hash === '#book' || params.get('book') === 'true';
          if (wantBook && formRef.current) {
            formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const firstInput = formRef.current.querySelector('input, textarea, button');
            if (firstInput) firstInput.focus();
          }
        } catch (e) {}
      }, [loc.hash, loc.search])}
    </div>
  )
}
