import React, { useState } from "react";
import { useVehicles } from "../context/VehicleContext";
import VehicleCard from "../components/VehicleCard";
import VehicleFilter from "../components/VehicleFilter";

export default function VehicleList() {
  const { state } = useVehicles();
  const [filter, setFilter] = useState({ marca: "", año: "", precio: "" });

  const filtered = state.vehicles.filter(v =>
    (!filter.marca || v.marca.toLowerCase().includes(filter.marca.toLowerCase())) &&
    (!filter.año || v.año.toString().includes(filter.año)) &&
    (!filter.precio || v.precio <= parseInt(filter.precio))
  );

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Inventario de Vehículos</h1>
      <VehicleFilter filter={filter} setFilter={setFilter} />
      <div className='grid md:grid-cols-3 gap-4'>
        {filtered.map(v => <VehicleCard key={v.id} vehicle={v} />)}
      </div>
    </div>
  );
}