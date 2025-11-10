import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="p-4 max-w-6xl mx-auto">
          <AppRoutes />
        </div>
      </div>
    </BrowserRouter>
  );
}
