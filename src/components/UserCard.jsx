import React from "react";

export default function UserCard({ users, onDeactivate, onReactivate }) {
  // Total users
  const totalUsers = users.length;
  // Recently registered (last 5)
  const recentUsers = [...users]
    .filter(u => u.role === 'user')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  // Suspicious/flagged users
  const flaggedUsers = users.filter(u => u.flagged || u.suspicious);

  return (
    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-2xl shadow-lg">
      <h3 className="font-bold text-lg mb-3 text-purple-700 flex items-center gap-2">
        <span className="material-icons text-purple-400">person</span> Users
      </h3>
      <div className="mb-4">
        <span className="font-semibold">Total Users:</span> {totalUsers}
      </div>
      <div className="mb-4">
        <span className="font-semibold">Recently Registered:</span>
        <ul className="mt-2 space-y-1">
          {recentUsers.length === 0 && <li className="text-sm text-gray-500">No recent users</li>}
          {recentUsers.map(u => (
            <li key={u.id} className="flex justify-between items-center bg-white rounded px-2 py-1 shadow">
              <span className="text-sm text-gray-800">{u.name} ({u.email})</span>
              <span className="text-xs text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        <span className="font-semibold">Flagged/Suspicious Accounts:</span>
        <ul className="mt-2 space-y-1">
          {flaggedUsers.length === 0 && <li className="text-sm text-gray-500">None</li>}
          {flaggedUsers.map(u => (
            <li key={u.id} className="flex justify-between items-center bg-red-50 rounded px-2 py-1 shadow">
              <span className="text-sm text-red-700">{u.name} ({u.email})</span>
              <div className="flex gap-2">
                {u.active ? (
                  <button onClick={() => onDeactivate(u.id)} className="px-2 py-1 bg-red-600 text-white rounded text-xs">Deactivate</button>
                ) : (
                  <button onClick={() => onReactivate(u.id)} className="px-2 py-1 bg-green-600 text-white rounded text-xs">Reactivate</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
