import React from "react";
import { Link } from "react-router-dom";

export default function VehicleCard({ vehicle }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md transition">
      <h2 className="font-semibold text-lg">{vehicle.marca} {vehicle.modelo}</h2>
      <p>Año: {vehicle.año}</p>
      <p>Precio: ${vehicle.precio}</p>
      <Link to={`/vehiculo/${vehicle.id}`} className="text-blue-600 hover:underline mt-2 block">
        Ver detalle
      </Link>
    </div>
  );
}
