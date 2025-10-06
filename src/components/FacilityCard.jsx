import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

export default function FacilityCard({ facility, onManage }) {
  const { currentUser, editFacility } = useApp()
  const isAdmin = currentUser && (currentUser.role === 'admin1' || currentUser.role === 'admin2')

  function handleToggle() {
    editFacility(facility.id, { outOfUse: !facility.outOfUse })
  }

  return (
    <div className={`rounded shadow overflow-hidden border-2 ${facility.outOfUse ? 'border-yellow-500 bg-yellow-50' : 'border-green-500 bg-white'}`}>
      <img src={facility.image} alt={facility.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h4 className="font-bold">{facility.name}</h4>
        <p className="text-sm text-gray-600">{facility.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs">{facility.openTime} - {facility.closeTime}</span>
          <Link to={`/facilities/${facility.id}`} className="px-3 py-1 bg-blue-600 text-white rounded text-sm">View</Link>
        </div>
        {isAdmin && (
          <>
            <button
              onClick={handleToggle}
              className={`mt-3 px-3 py-1 rounded text-sm font-semibold w-full ${facility.outOfUse ? 'bg-yellow-500 text-white' : 'bg-green-600 text-white'}`}
            >
              {facility.outOfUse ? 'Set as Available' : 'Set as In Maintenance'}
            </button>
            <button
              onClick={onManage}
              className="mt-2 px-3 py-1 rounded text-sm font-semibold w-full bg-blue-500 text-white"
            >
              Manage Facility
            </button>
          </>
        )}
        <div className="mt-3">
          {facility.outOfUse ? (
            <div className="text-sm text-yellow-700 font-semibold">In Maintenance - Booking unavailable</div>
          ) : (
            <div className="text-sm text-green-700 font-semibold">Available for booking</div>
          )}
        </div>
        {!isAdmin && (
          <div className="mt-3">
            {facility.outOfUse ? (
              <button disabled className="px-3 py-1 rounded text-sm bg-gray-400 text-white w-full cursor-not-allowed">Book (Unavailable)</button>
            ) : (
              <Link to={`/facilities/${facility.id}#book`} className="px-3 py-1 bg-orange-500 text-white rounded text-sm w-full block text-center">Book</Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
