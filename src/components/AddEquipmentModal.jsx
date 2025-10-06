// src/components/AddEquipmentModal.jsx
import React, { useState } from "react";

const AddEquipmentModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    status: "available",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...formData, id: Date.now() });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Add New Equipment</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="name" placeholder="Equipment Name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
          <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded" required />
          <input name="price" type="number" placeholder="Price (₦)" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded" required />
          <input name="quantity" type="number" placeholder="Quantity" value={formData.quantity} onChange={handleChange} className="w-full p-2 border rounded" required />
          <div className="flex justify-end space-x-3 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEquipmentModal;
