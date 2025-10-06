import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import ManageFacilities from "./Admin/ManageFacilities";
import HiredServices from "./Admin/HiredServices";

export default function Admin() {
  return (
    <Routes>
      <Route path="dashboard" element={<AdminDashboard />} />
      <Route path="facilities" element={<ManageFacilities />} />
      <Route path="hired-services" element={<HiredServices />} />
      <Route path="*" element={<Navigate to="dashboard" />} />
    </Routes>
  );
}
