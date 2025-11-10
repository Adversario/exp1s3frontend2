import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import VehicleList from "./pages/VehicleList.jsx";
import VehicleDetail from "./pages/VehicleDetail.jsx";
import PossiblePurchases from "./pages/PossiblePurchases.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/inventario" element={<VehicleList />} />
      <Route path="/vehiculo/:id" element={<VehicleDetail />} />
      <Route path="/posibles-compras" element={<PossiblePurchases />} />
    </Routes>
  );
}