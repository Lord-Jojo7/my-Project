import React from "react";

export default function MetricCard({ title, value, icon, color, info }) {
  function handleClick() {
    // Show info or fallback to title and value
    alert(info || `${title}: ${value}`);
  }
  return (
    <button
      className={`rounded-xl shadow flex flex-col items-center justify-center p-5 ${color} transition hover:scale-105 hover:shadow-lg duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300`}
      style={{ cursor: 'pointer' }}
      onClick={handleClick}
    >
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-lg font-semibold mb-1 text-gray-700">{title}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
    </button>
  );
}
