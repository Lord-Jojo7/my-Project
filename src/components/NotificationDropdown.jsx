import React, { useState, useRef } from "react";

export default function NotificationDropdown({ notifications }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-2 px-4 py-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg text-blue-700 font-bold text-lg hover:bg-blue-200 transition"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="inline-block text-2xl">🔔</span> Notifications
        <span className="ml-2 text-xs bg-blue-500 text-white rounded-full px-2 py-0.5">{notifications?.length || 0}</span>
        <svg className={`ml-2 w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </button>
      {open && (
        <div className="absolute z-10 mt-2 right-0 w-80 bg-white rounded-xl shadow-xl border border-blue-100 p-3">
          <div className="font-semibold text-blue-600 mb-2">Notifications</div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {notifications && notifications.length > 0 ? notifications.map((n, i) => (
              <button
                key={i}
                className="w-full text-left bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg px-3 py-2 flex items-center gap-2 transition duration-150 focus:outline-none"
                onClick={() => alert(n)}
              >
                <span className="text-blue-500 text-lg">🔔</span>
                <span className="text-gray-800 text-sm font-medium">{n}</span>
              </button>
            )) : (
              <div className="text-sm text-gray-500">No notifications</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
