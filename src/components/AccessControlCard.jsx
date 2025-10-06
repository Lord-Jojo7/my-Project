import React, { useState } from "react";

const defaultAcls = [
  { id: "acl1", name: "Manage Facilities", description: "Can create, edit, and delete facilities", roles: ["admin1", "admin2"] },
  { id: "acl2", name: "Manage Bookings", description: "Can approve or reject bookings", roles: ["admin1", "admin2"] },
  { id: "acl3", name: "Manage Users", description: "Can deactivate or reactivate users", roles: ["admin2"] },
  { id: "acl4", name: "Manage Admins", description: "Can create, edit, and delete admin accounts", roles: ["admin2"] },
];

export default function AccessControlCard({ acls, onUpdate }) {
  const [aclList, setAclList] = useState(acls || defaultAcls);

  function handleRoleToggle(aclId, role) {
    setAclList(prev => prev.map(acl =>
      acl.id === aclId
        ? { ...acl, roles: acl.roles.includes(role) ? acl.roles.filter(r => r !== role) : [...acl.roles, role] }
        : acl
    ));
    if (onUpdate) onUpdate(aclId, role);
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-2xl shadow-lg mb-6">
      <h3 className="font-bold text-lg mb-3 text-indigo-700 flex items-center gap-2">
        <span className="material-icons text-indigo-400">security</span> Access Control List
      </h3>
      <div className="space-y-4">
        {aclList.map(acl => (
          <div key={acl.id} className="bg-white rounded shadow p-3">
            <div className="font-semibold text-gray-800 mb-1">{acl.name}</div>
            <div className="text-xs text-gray-500 mb-2">{acl.description}</div>
            <div className="flex gap-3">
              {["admin1", "admin2"].map(role => (
                <label key={role} className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    checked={acl.roles.includes(role)}
                    onChange={() => handleRoleToggle(acl.id, role)}
                  />
                  <span className={role === "admin2" ? "text-indigo-700 font-bold" : "text-gray-700"}>{role === "admin2" ? "Super Admin" : "Admin 1"}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
