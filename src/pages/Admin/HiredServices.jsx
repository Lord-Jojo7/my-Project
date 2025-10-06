// src/pages/Admin/HiredServices.jsx
import React, { useState } from "react";
import { mockEquipment } from "../data/mockEquipmentData";
import EquipmentList from "../../components/EquipmentList";
import AddEquipmentModal from "../../components/AddEquipmentModal";

const HiredServices = () => {
  const [equipment, setEquipment] = useState(mockEquipment);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAdd = (newItem) => {
    setEquipment([...equipment, newItem]);
  };

  const handleRemove = (id) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      setEquipment(equipment.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Hired Services / Equipment Rentals</h1>
      <p className="text-gray-500 mb-4">Manage all rental equipment available to customers.</p>

      <EquipmentList equipment={equipment} onRemove={handleRemove} />

      <div className="flex justify-center mt-6">
        <button onClick={() => setIsModalOpen(true)} className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          + Add Equipment
        </button>
      </div>

      <AddEquipmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAdd}
      />
    </div>
  );
};

export default HiredServices;
