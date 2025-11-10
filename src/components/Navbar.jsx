import React from "react";
import { NavLink } from "react-router-dom";

const link = "hover:underline px-3 py-1 rounded";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <NavLink to="/" className={({ isActive }) => `${link} ${isActive ? "bg-blue-800" : ""}`}>
        Inicio
      </NavLink>
      <NavLink to="/inventario" className={({ isActive }) => `${link} ${isActive ? "bg-blue-800" : ""}`}>
        Inventario
      </NavLink>
      <NavLink to="/posibles-compras" className={({ isActive }) => `${link} ${isActive ? "bg-blue-800" : ""}`}>
        Posibles Compras
      </NavLink>
    </nav>
  );
}
