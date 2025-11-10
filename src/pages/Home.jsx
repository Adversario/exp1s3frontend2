import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className='text-center mt-10'>
      <h1 className='text-3xl font-bold mb-4'>Sistema de Venta de Vehículos</h1>
      <p className='mb-6'>Gestiona tu inventario y marca vehículos de interés.</p>
      <Link to='/inventario' className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'>Ver Inventario</Link>
    </div>
  );
}