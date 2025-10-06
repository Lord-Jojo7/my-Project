import React, { useState } from "react";

export default function AdminManagementCard({ admins, onCreate, onEdit, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "admin1" });
  const [editId, setEditId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (editId) {
      onEdit(editId, form);
    } else {
      onCreate(form);
    }
    setForm({ name: "", email: "", password: "", role: "admin1" });
    setEditId(null);
    setShowForm(false);
  }

  function handleEdit(admin) {
    setForm({ name: admin.name, email: admin.email, password: admin.password, role: admin.role });
    setEditId(admin.id);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      onDelete(id);
    }
  }

  return (
    <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-4 rounded-2xl shadow-lg mb-6">
      <h3 className="font-bold text-lg mb-3 text-teal-700 flex items-center gap-2">
        <span className="material-icons text-teal-400">admin_panel_settings</span> Admin Management
      </h3>
      <div className="mb-4">
        <button
          className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
          onClick={() => { setShowForm(true); setEditId(null); setForm({ name: "", email: "", password: "", role: "admin1" }); }}
        >
          Create Admin
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-3 rounded shadow mb-4">
          <div className="mb-2">
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="w-full border px-2 py-1 rounded"
              required
            />
          </div>
          <div className="mb-2">
            <input
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
              className="w-full border px-2 py-1 rounded"
              required
              type="email"
            />
          </div>
          <div className="mb-2">
            <input
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="Password"
              className="w-full border px-2 py-1 rounded"
              required
              type="password"
            />
          </div>
          <div className="mb-2">
            <select
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
              className="w-full border px-2 py-1 rounded"
            >
              <option value="admin1">Admin 1</option>
              <option value="admin2">Super Admin</option>
            </select>
          </div>
          <button className="px-3 py-1 bg-teal-600 text-white rounded">{editId ? "Update" : "Create"}</button>
          <button type="button" className="ml-2 px-3 py-1 bg-gray-300 text-gray-700 rounded" onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      )}
      <div>
        <div className="font-semibold text-sm text-gray-600 mb-1">Admin Accounts</div>
        <div className="space-y-2">
          {admins.length === 0 && <div className="text-xs text-gray-400">No admin accounts</div>}
          {admins.map(admin => (
            <div key={admin.id} className="flex items-center gap-2 bg-white rounded px-2 py-1 shadow border border-teal-200">
              <span className="material-icons text-teal-400">person</span>
              <span className="text-xs font-medium text-gray-700">{admin.name}</span>
              <span className="text-xs text-gray-500">{admin.email}</span>
              <span className="text-xs text-gray-400">{admin.role === "admin2" ? "Super Admin" : "Admin 1"}</span>
              <button className="ml-auto px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded" onClick={() => handleEdit(admin)}>Edit</button>
              <button className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-700 rounded" onClick={() => handleDelete(admin.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
