// src/components/EquipmentList.jsx
import React from "react";

const EquipmentList = ({ equipment, onRemove }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      {equipment.map((item) => (
        <div key={item.id} className="p-4 bg-white shadow rounded-xl border">
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <p className="text-sm text-gray-600">Category: {item.category}</p>
          <p className="text-sm text-gray-600">Price: ₦{item.price}</p>
          <p className={`text-sm ${item.quantity < 5 ? "text-red-600" : "text-green-600"}`}>
            Quantity: {item.quantity} {item.quantity < 5 && "(Low Stock)"}
          </p>
          <p className="text-sm text-gray-600">Status: {item.status}</p>
          <button onClick={() => onRemove(item.id)} className="mt-3 px-3 py-1 bg-red-500 text-white rounded">Remove</button>
        </div>
      ))}
    </div>
  );
};

export default EquipmentList;
