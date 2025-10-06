import React from "react";
import { useApp } from "../contexts/AppContext";
import MetricCard from "../components/MetricCard";
import AdminBookingsTable from "../components/AdminBookingsTable";
import ComplaintCard from "../components/ComplaintCard";

export default function AdminDashboard() {
  const { facilities, bookings, users, complaints, notifications } = useApp();
  const totalFacilities = facilities.length;
  const totalBookings = bookings.length;
  const activeUsers = users.filter(u => u.role === 'user').length;
  const revenueSummary = bookings.reduce((sum, b) => sum + (b.amount ? Number(b.amount) : 0), 0);
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;
  const acceptedBookings = bookings.filter(b => b.status === 'approved').length;
  const rejectedBookings = bookings.filter(b => b.status === 'rejected').length;
  const totalComplaints = complaints.length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 mb-6">
        <MetricCard title="Total Facilities" value={totalFacilities} icon="🏟️" color="bg-blue-100" />
        <MetricCard title="Total Bookings" value={totalBookings} icon="📅" color="bg-green-100" />
        <MetricCard title="Active Users" value={activeUsers} icon="👥" color="bg-purple-100" />
        <MetricCard title="Revenue" value={`₦${revenueSummary.toLocaleString()}`} icon="💰" color="bg-yellow-100" />
        <MetricCard title="Pending Bookings" value={pendingBookings} icon="⏳" color="bg-orange-100" />
        <MetricCard title="Accepted Bookings" value={acceptedBookings} icon="✅" color="bg-teal-100" />
        <MetricCard title="Rejected Bookings" value={rejectedBookings} icon="❌" color="bg-red-100" />
      </div>

      {/* Notifications Card */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl shadow-lg">
        <h3 className="font-bold text-lg mb-3 text-blue-700 flex items-center gap-2">
          <span className="material-icons text-blue-400">notifications</span> Notifications
        </h3>
        <div className="space-y-3">
          {notifications && notifications.length > 0 ? notifications.map((n, i) => (
            <button
              key={i}
              className="w-full text-left bg-white hover:bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 shadow transition flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
              onClick={() => alert(`Notification: ${n}`)}
            >
              <span className="material-icons text-blue-400">notification_important</span>
              <span className="text-sm text-gray-800">{n}</span>
            </button>
          )) : <div className="text-sm text-gray-500">No notifications</div>}
        </div>
      </div>

      {/* Bookings Table */}
      <AdminBookingsTable />

      {/* Complaints Card */}
      <div className="bg-white p-3 rounded shadow">
        <h3 className="font-semibold">User Complaints</h3>
        <div className="space-y-2">
          {complaints.length === 0 && <div className="text-sm text-gray-600">No complaints logged</div>}
          {complaints.map(c => (
            <div key={c.id} className="border p-2 rounded">
              <div className="text-sm">{c.text}</div>
              <div className="text-xs text-gray-500 mt-1">By: {users.find(u=>u.id===c.userId)?.name || 'Unknown'} {new Date(c.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
