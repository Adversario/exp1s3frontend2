import React from "react";
import { useVehicles } from "../context/VehicleContext";

export default function PossiblePurchases() {
  const { state, dispatch } = useVehicles();

  const handleDesmarcar = (vehiculo) => {
    dispatch({ type: "DESMARCAR_COMPRA", payload: vehiculo });
  };

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Posibles Compras</h1>
      {state.posiblesCompras.length === 0 ? <p>No hay vehículos marcados.</p> :
        <div className='grid md:grid-cols-3 gap-4'>
          {state.posiblesCompras.map(v => (
            <div key={v.id} className='bg-white p-4 rounded shadow'>
              <h2>{v.marca} {v.modelo}</h2>
              <button onClick={() => handleDesmarcar(v)} className='mt-2 bg-red-500 text-white px-3 py-1 rounded'>
                Desmarcar
              </button>
            </div>
          ))}
        </div>}
    </div>
  );
}