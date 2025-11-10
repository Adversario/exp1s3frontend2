import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useVehicles } from "../context/VehicleContext";

export default function VehicleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useVehicles();
  const vehicle = state.vehicles.find(v => v.id === Number(id));

  if (!vehicle) return <p>Vehículo no encontrado</p>;

  const handleMarcar = () => {
    dispatch({ type: "MARCAR_COMPRA", payload: vehicle });
    navigate("/posibles-compras");
  };

  return (
    <div className='bg-white p-6 rounded shadow'>
      <h2 className='text-xl font-semibold mb-2'>{vehicle.marca} {vehicle.modelo}</h2>
      <p>Año: {vehicle.año}</p>
      <p>Precio: ${vehicle.precio}</p>
      <button onClick={handleMarcar} className='mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'>
        Marcar como posible compra
      </button>
    </div>
  );
}