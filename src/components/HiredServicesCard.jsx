import React, { useState } from "react";

const equipmentList = [
  { id: 1, name: "Basketball", price: 500 },
  { id: 2, name: "Football", price: 400 },
  { id: 3, name: "Tennis Racket", price: 350 },
  { id: 4, name: "Volleyball", price: 300 },
  { id: 5, name: "Handball", price: 250 },
];

export default function HiredServicesCard({ onRent }) {
  const [selected, setSelected] = useState([]);

  function handleToggle(equipment) {
    setSelected(prev =>
      prev.includes(equipment.id)
        ? prev.filter(id => id !== equipment.id)
        : [...prev, equipment.id]
    );
  }

  const totalCost = selected.reduce(
    (sum, id) => sum + (equipmentList.find(eq => eq.id === id)?.price || 0),
    0
  );

  function handleRent() {
    if (selected.length === 0) return alert("Select at least one equipment.");
    const items = equipmentList.filter(eq => selected.includes(eq.id));
    onRent && onRent(items, totalCost);
    alert(`Rented: ${items.map(i => i.name).join(", ")}\nTotal Cost: ₦${totalCost}`);
    setSelected([]);
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl shadow-lg">
      <h3 className="font-bold text-lg mb-3 text-green-700 flex items-center gap-2">
        <span className="material-icons text-green-400">shopping_cart</span> Hired Services
      </h3>
      <div className="mb-4">
        <span className="font-semibold">Available Equipments:</span>
        <ul className="mt-2 space-y-2">
          {equipmentList.map(eq => (
            <li key={eq.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selected.includes(eq.id)}
                onChange={() => handleToggle(eq)}
                className="accent-green-600"
              />
              <span className="text-sm text-gray-800">{eq.name}</span>
              <span className="text-xs text-gray-500">₦{eq.price}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-4 text-green-700 font-semibold">Total Cost: ₦{totalCost}</div>
      <button
        className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700 transition"
        onClick={handleRent}
      >
        Rent Selected
      </button>
    </div>
  );
}
