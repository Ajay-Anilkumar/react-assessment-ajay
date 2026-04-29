import { useEffect, useMemo, useState } from "react";
import Filters from "./components/Filters";
import FlightTable from "./components/FlightTable";
import SearchBar from "./components/SearchBar";
import { useFlights } from "./hooks/useFlight";
import { applySearch, applyFilters } from "./utils/filterUtils";
import { defaultFlightFilters } from "./types/type";

const Home = () => {
  const { flights, updateFlight, toggleStatus, deleteFlights } = useFlights();

  const [filters, setFilters] = useState(defaultFlightFilters);
  const [search, setSearch] = useState("");
  const [tableHeight, setTableHeight] = useState(420);

  const filtered = applySearch(applyFilters(flights, filters), search);
  const aocOptions = useMemo(
    () => Array.from(new Set(flights.map(f => f.aoc))).sort(),
    [flights]
  );

  useEffect(() => {
    const updateHeight = () => {
      const available = window.innerHeight - 260;
      setTableHeight(Math.max(260, available));
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <div
      style={{
        padding: 20,
        height: "100vh",
        overflow: "hidden",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SearchBar value={search} onChange={setSearch} />
      <Filters
        filters={filters}
        setFilters={setFilters}
        aocOptions={aocOptions}
      />

      <FlightTable
        flights={filtered}
        updateFlight={updateFlight}
        toggleStatus={toggleStatus}
        deleteFlights={deleteFlights}
        height={tableHeight}
      />
    </div>
  );
};

export default Home;