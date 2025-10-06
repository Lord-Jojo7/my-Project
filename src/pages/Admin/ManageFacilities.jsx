import React from "react";
import FacilityCard from "../../components/FacilityCard";
import { useApp } from "../../contexts/AppContext";

export default function ManageFacilities() {
  const { facilities } = useApp();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Manage Facilities</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {facilities.map(facility => (
          <FacilityCard key={facility.id} facility={facility} />
        ))}
      </div>
    </div>
  );
}
