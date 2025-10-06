import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

import basketball from '/images/basketball.jpg' 
import volleyball from '/images/volleyball2.jpg'
import tennis from '/images/tennis.jpg'
import football from '/images/football.jpg'
import handball from '/images/handball.jpg'




const AppContext = createContext(null)

const sampleFacilities = [
  // Football Pitches
  {
    id: 'pitchA',
    name: 'Northgate Pitch A',
    description: 'Pitch: Northgate Pitch A\nLocation: Northgate',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'Northgate',
  },
  {
    id: 'pitchB',
    name: 'Northgate Pitch B',
    description: 'Pitch: Northgate Pitch B\nLocation: Northgate',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'Northgate',
  },
  {
    id: 'pitchC',
    name: 'Northgate Pitch C',
    description: 'Pitch: Northgate Pitch C\nLocation: Northgate',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'Northgate',
  },
  {
    id: 'phase2',
    name: 'Phase2 Pitch',
    description: 'Pitch: Phase2 Pitch\nLocation: Phase2, Opposite Shehu Idris Hostel',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'Phase2, Opposite Shehu Idris Hostel',
  },
  {
    id: 'oldtimers',
    name: 'Old Timers Pitch',
    description: 'Pitch: Old timers pitch\nLocation: ABU Gymnasium',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'ABU Gymnasium',
  },
  {
    id: 'mainstadium',
    name: 'Main Stadium Pitch',
    description: 'Pitch: Main stadium pitch\nLocation: ABU Gymnasium',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'ABU Gymnasium',
  },
  {
    id: 'dramavillage',
    name: 'Drama Village Pitch',
    description: 'Pitch: Drama Village pitch\nLocation: ABU Drama Village',
    image: football,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Football',
    location: 'ABU Drama Village',
  },
  // Basketball Courts
  {
    id: 'basketballAmina',
    name: 'Basketball Court (Amina)',
    description: 'Court: Basketball Court\nLocation: Opposite Amina Hostel',
    image: basketball,
    openTime: '06:00',
    closeTime: '22:00',
    outOfUse: false,
    type: 'Basketball',
    location: 'Opposite Amina Hostel',
  },
  {
    id: 'basketballGym',
    name: 'Basketball Court (Gymnasium)',
    description: 'Court: Basketball court\nLocation: ABU Gymnasium',
    image: basketball,
    openTime: '06:00',
    closeTime: '22:00',
    outOfUse: false,
    type: 'Basketball',
    location: 'ABU Gymnasium',
  },
  // Tennis Courts
  {
    id: 'tennisGym',
    name: 'Tennis Court (Gymnasium)',
    description: 'Court: Tennis court\nLocation: ABU Gymnasium',
    image: tennis,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Tennis',
    location: 'ABU Gymnasium',
  },
  // Volleyball Courts
  {
    id: 'volleyballGym',
    name: 'Volleyball Court (Gymnasium)',
    description: 'Court: Volleyball court\nLocation: ABU Gymnasium',
    image: volleyball,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Volleyball',
    location: 'ABU Gymnasium',
  },
  // Handball Courts
  {
    id: 'handballGym',
    name: 'Handball Court (Gymnasium)',
    description: 'Court: Handball court\nLocation: ABU Gymnasium',
    image: handball,
    openTime: '06:00',
    closeTime: '19:00',
    outOfUse: false,
    type: 'Handball',
    location: 'ABU Gymnasium',
  },

]


const sampleUsers = [
  // Note: passwords are included here only for local/demo purposes
  { id: 'u1', name: 'Alice Student', email: 'alice@abu.edu.ng', role: 'user', password: 'alice123' },
  { id: 'admin1', name: 'Level 1 Admin', email: 'admin1@abu.edu.ng', role: 'admin1', password: 'admin1pass' },
  { id: 'admin2', name: 'Super Admin', email: 'admin2@abu.edu.ng', role: 'admin2', password: 'admin2pass' }
]

const sampleBookings = [
  {
    id: 'b1',
    facilityId: 'pitchA',
    date: '2025-10-06',
    startTime: '08:00',
    endTime: '09:00',
    userId: 'u1',
    status: 'pending',
    admin1Status: 'pending',
    admin2Status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2025-10-05T09:00:00.000Z'
  },
  {
    id: 'b2',
    facilityId: 'basketballAmina',
    date: '2025-10-07',
    startTime: '10:00',
    endTime: '11:00',
    userId: 'u1',
    status: 'approved',
    admin1Status: 'approved',
    admin2Status: 'approved',
    paymentStatus: 'paid',
    createdAt: '2025-10-05T10:00:00.000Z'
  },
  {
    id: 'b3',
    facilityId: 'tennisGym',
    date: '2025-10-08',
    startTime: '12:00',
    endTime: '13:00',
    userId: 'u1',
    status: 'rejected',
    admin1Status: 'rejected',
    admin2Status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2025-10-05T11:00:00.000Z'
  },
  {
    id: 'b4',
    facilityId: 'volleyballGym',
    date: '2025-10-09',
    startTime: '14:00',
    endTime: '15:00',
    userId: 'u1',
    status: 'pending',
    admin1Status: 'pending',
    admin2Status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2025-10-05T12:00:00.000Z'
  }
]

export function AppProvider({ children }) {
  // Load persisted state from localStorage when available
  const loadJson = (key, fallback) => {
    try {
      const v = localStorage.getItem(key)
      return v ? JSON.parse(v) : fallback
    } catch (e) {
      return fallback
    }
  }

  const [users, setUsers] = useState(() => loadJson('abu_users', sampleUsers))
  const [facilities, setFacilities] = useState(() => loadJson('abu_facilities', sampleFacilities))
  const [bookings, setBookings] = useState(() => loadJson('abu_bookings', sampleBookings))
  const [complaints, setComplaints] = useState(() => loadJson('abu_complaints', []))
  const [notifications, setNotifications] = useState(() => loadJson('abu_notifications', []))
  const [currentUser, setCurrentUser] = useState(() => loadJson('abu_currentUser', null))

  // Persist relevant pieces to localStorage
  useEffect(() => { localStorage.setItem('abu_users', JSON.stringify(users)) }, [users])
  useEffect(() => { localStorage.setItem('abu_facilities', JSON.stringify(facilities)) }, [facilities])
  useEffect(() => { localStorage.setItem('abu_bookings', JSON.stringify(bookings)) }, [bookings])
  useEffect(() => { localStorage.setItem('abu_complaints', JSON.stringify(complaints)) }, [complaints])
  useEffect(() => { localStorage.setItem('abu_notifications', JSON.stringify(notifications)) }, [notifications])
  useEffect(() => {
    if (currentUser) localStorage.setItem('abu_currentUser', JSON.stringify(currentUser))
    else localStorage.removeItem('abu_currentUser')
  }, [currentUser])
  function addComplaint(text) {
    if (!currentUser) return { ok: false, message: 'Not logged in' }
    const complaint = {
      id: uuidv4(),
      userId: currentUser.id,
      text,
      createdAt: new Date().toISOString()
    }
    setComplaints(prev => [...prev, complaint])
    setNotifications(prev => [...prev, `New complaint from ${currentUser.name}`])
    return { ok: true, complaint }
  }

  function register(name, email, phone, password, role = 'user') {
    const exists = users.find(u => u.email === email)
    if (exists) return { ok: false, message: 'Email already exists' }
    if (!password || password.length < 4) return { ok: false, message: 'Password too short' }
    const user = { id: uuidv4(), name, email, phone, password, role }
    setUsers(prev => [...prev, user])
    setCurrentUser(user)
    return { ok: true, user }
  }

  function login(email, password) {
    const user = users.find(u => u.email === email)
    if (!user || user.password !== password) return { ok: false }
    setCurrentUser(user)
    return { ok: true, user }
  }

  function logout() {
    setCurrentUser(null)
  }

  function addFacility(data) {
    const f = { ...data, id: uuidv4() }
    setFacilities(prev => [...prev, f])
    return f
  }

  function editFacility(id, updates) {
    setFacilities(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f))
  }

  function removeFacility(id) {
    setFacilities(prev => prev.filter(f => f.id !== id))
    setBookings(prev => prev.filter(b => b.facilityId !== id))
  }


  // Helper to check time overlap
  function timesOverlap(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd
  }

  // Helper to add 1 hour to a time string "HH:mm"
  function addHourToTime(timeStr) {
    const [h, m] = timeStr.split(":").map(Number);
    let hour = h + 1;
    if (hour > 23) hour = 23;
    return `${hour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }

  function isWithinOpenHours(facility, startTime, endTime) {
    return startTime >= facility.openTime && endTime <= facility.closeTime
  }

  function addBooking({ facilityId, date, startTime, endTime, paymentStatus = 'unpaid' }) {
    const facility = facilities.find(f => f.id === facilityId)
    if (!facility) return { ok: false, message: 'Facility not found' }
    if (facility.outOfUse) return { ok: false, message: 'Facility is out of use' }
    if (!isWithinOpenHours(facility, startTime, endTime)) return { ok: false, message: 'Outside opening hours' }

    // Prevent double booking: check bookings for same facility and date with approved or pending
    const conflict = bookings.find(b => b.facilityId === facilityId && b.date === date && b.status !== 'rejected' &&
      timesOverlap(b.startTime, b.endTime, startTime, endTime))
    if (conflict) return { ok: false, message: 'Time slot already booked' }

    // Enforce 1-hour buffer after previous booking
    const prevBooking = bookings
      .filter(b => b.facilityId === facilityId && b.date === date && b.status !== 'rejected')
      .filter(b => b.endTime <= startTime)
      .sort((a, b) => b.endTime.localeCompare(a.endTime))[0];
    if (prevBooking) {
      const nextAllowedStart = addHourToTime(prevBooking.endTime);
      if (startTime < nextAllowedStart) {
        return { ok: false, message: 'Time slot already booked' };
      }
    }

    // Two-step approval: admin1 must approve first, then admin2 (super admin)
    let status = 'pending';
    let admin1Status = 'pending';
    let admin2Status = 'pending';

    const booking = {
      id: uuidv4(),
      facilityId,
      date,
      startTime,
      endTime,
      userId: currentUser?.id || null,
      status,
      admin1Status,
      admin2Status,
      paymentStatus,
      createdAt: new Date().toISOString()
    }
    setBookings(prev => [...prev, booking])
    setNotifications(prev => [...prev, `New booking request for ${facility.name}`])
    return { ok: true, booking }
  }

  function approveBooking(id) {
    setBookings(prev => prev.map(b => {
      if (b.id !== id) return b;
      // Admin1 approves first
      if (currentUser?.role === 'admin1' && b.admin1Status === 'pending') {
        return { ...b, admin1Status: 'approved', status: 'pending' };
      }
      // Super admin can only approve if admin1 has approved
      if (currentUser?.role === 'admin2' && b.admin1Status === 'approved' && b.admin2Status === 'pending') {
        return { ...b, admin2Status: 'approved', status: 'approved', paymentStatus: 'paid' };
      }
      return b;
    }))
    setNotifications(prev => [...prev, `Booking ${id} approved`])
  }

  function rejectBooking(id) {
    setBookings(prev => prev.map(b => {
      if (b.id !== id) return b;
      // If admin1 rejects, booking is hidden from super admin
      if (currentUser?.role === 'admin1' && b.admin1Status === 'pending') {
        return { ...b, admin1Status: 'rejected', status: 'rejected' };
      }
      // Super admin can only reject if admin1 has approved
      if (currentUser?.role === 'admin2' && b.admin1Status === 'approved' && b.admin2Status === 'pending') {
        return { ...b, admin2Status: 'rejected', status: 'rejected' };
      }
      return b;
    }))
    setNotifications(prev => [...prev, `Booking ${id} rejected`])
  }

  return (
    <AppContext.Provider value={{
      users,
      facilities,
      bookings,
      complaints,
      notifications,
      currentUser,
      register,
      login,
      logout,
      addFacility,
      editFacility,
      removeFacility,
      addBooking,
      approveBooking,
      rejectBooking,
      addComplaint,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)