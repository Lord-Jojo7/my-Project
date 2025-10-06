
import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import FacilityCard from '../components/FacilityCard'
import AddFacilityModal from '../components/AddFacilityModal'
import ManageFacilityModal from '../components/ManageFacilityModal'

export default function Facilities() {
  const { facilities, currentUser } = useApp()
  const isAdmin = currentUser && (currentUser.role === 'admin1' || currentUser.role === 'admin2')
  const [addOpen, setAddOpen] = useState(false)
  const [manageOpen, setManageOpen] = useState(false)
  const [selectedFacility, setSelectedFacility] = useState(null)
  const groups = facilities.reduce((acc, f) => {
    const key = f.type || 'Other'
    if (!acc[key]) acc[key] = []
    acc[key].push(f)
    return acc
  }, {})

  const order = ['Football', 'Basketball', 'Tennis', 'Volleyball', 'Handball']

  const [open, setOpen] = useState(() => {
    const init = {}
    order.forEach((t, i) => { init[t] = i === 0 }) // open first group by default
    Object.keys(groups).filter(t => !order.includes(t)).forEach(t => { init[t] = false })
    return init
  })

  function toggleType(t) { setOpen(prev => ({ ...prev, [t]: !prev[t] })) }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Facilities</h2>
      {isAdmin && (
        <button onClick={() => setAddOpen(true)} className="mb-4 px-4 py-2 bg-green-600 text-white rounded font-semibold">Add Facility</button>
      )}

      {order.map(type => (
        groups[type] && groups[type].length > 0 ? (
          <section key={type} className="mb-6">
            <button onClick={() => toggleType(type)} aria-expanded={!!open[type]} className="w-full flex items-center justify-between bg-gray-100 p-3 rounded">
              <div className="text-lg font-semibold">{type} {type === 'Football' ? 'Pitches' : 'Courts'}</div>
              <div className={`transform transition-transform ${open[type] ? 'rotate-90' : ''}`}>
                ▶
              </div>
            </button>

            {open[type] && (
              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                {groups[type].map(f => (
                  <FacilityCard
                    key={f.id}
                    facility={f}
                    onManage={isAdmin ? () => { setSelectedFacility(f); setManageOpen(true); } : undefined}
                  />
                ))}
              </div>
            )}
          </section>
        ) : null
      ))}

      {/* render any other types not in the order list */}
      {Object.keys(groups).filter(t => !order.includes(t)).map(t => (
        <section key={t} className="mb-6">
          <button onClick={() => toggleType(t)} aria-expanded={!!open[t]} className="w-full flex items-center justify-between bg-gray-100 p-3 rounded">
            <div className="text-lg font-semibold">{t}</div>
            <div className={`transform transition-transform ${open[t] ? 'rotate-90' : ''}`}>▶</div>
          </button>

          {open[t] && (
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
              {groups[t].map(f => (
                <FacilityCard
                  key={f.id}
                  facility={f}
                  onManage={isAdmin ? () => { setSelectedFacility(f); setManageOpen(true); } : undefined}
                />
              ))}
            </div>
          )}
        </section>
      ))}
      <AddFacilityModal open={addOpen} onClose={() => setAddOpen(false)} />
      {manageOpen && selectedFacility && (
        <ManageFacilityModal open={manageOpen} onClose={() => { setManageOpen(false); setSelectedFacility(null); }} facility={selectedFacility} />
      )}
    </div>
  )
}
