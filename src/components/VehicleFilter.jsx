import React from "react";

export default function VehicleFilter({ filter, setFilter }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <input type="text" placeholder="Marca" value={filter.marca}
        onChange={(e) => setFilter({ ...filter, marca: e.target.value })}
        className="border p-2 rounded" />
      <input type="number" placeholder="Año" value={filter.año}
        onChange={(e) => setFilter({ ...filter, año: e.target.value })}
        className="border p-2 rounded" />
      <input type="number" placeholder="Precio máximo" value={filter.precio}
        onChange={(e) => setFilter({ ...filter, precio: e.target.value })}
        className="border p-2 rounded" />
    </div>
  );
}
