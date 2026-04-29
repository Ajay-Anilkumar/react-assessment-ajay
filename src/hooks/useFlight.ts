// hooks/useFlights.ts
import { useEffect, useState } from "react";
import data from "../data/flights.json";
import type { Flight } from "../types/type";

export const useFlights = () => {
  const [flights, setFlights] = useState<Flight[]>([]);

useEffect(() => {
  setFlights(data.flights as Flight[]);
}, []);

  const updateFlight = (updated: Flight) => {
    setFlights(prev =>
      prev.map(f => (f.id === updated.id ? updated : f))
    );
  };

  const deleteFlights = (ids: string[]) => {
    setFlights(prev => prev.filter(f => !ids.includes(f.id)));
  };

  const toggleStatus = (id: string) => {
    setFlights(prev =>
      prev.map(f =>
        f.id === id
          ? { ...f, status: f.status === "Active" ? "Inactive" : "Active" }
          : f
      )
    );
  };

  return {
    flights,
    updateFlight,
    deleteFlights,
    toggleStatus,
  };
};