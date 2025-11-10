import React, { createContext, useReducer, useContext } from "react";

const VehicleContext = createContext();

const initialState = {
  vehicles: [
    { id: 1, marca: "Toyota", modelo: "Corolla", año: 2020, precio: 1200000 },
    { id: 2, marca: "Ford", modelo: "Focus", año: 2019, precio: 1000000 },
    { id: 3, marca: "Kia", modelo: "Rio", año: 2021, precio: 1300000 },
  ],
  posiblesCompras: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "MARCAR_COMPRA":
      return {
        ...state,
        posiblesCompras: [...state.posiblesCompras, action.payload],
        vehicles: state.vehicles.filter(v => v.id !== action.payload.id),
      };
    case "DESMARCAR_COMPRA":
      return {
        ...state,
        vehicles: [...state.vehicles, action.payload],
        posiblesCompras: state.posiblesCompras.filter(v => v.id !== action.payload.id),
      };
    default:
      return state;
  }
}

export const VehicleProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <VehicleContext.Provider value={{ state, dispatch }}>
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicles = () => useContext(VehicleContext);
