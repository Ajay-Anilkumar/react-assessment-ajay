// components/FlightTable.tsx
import { useEffect, useMemo, useState } from "react";
import { Button } from "@mui/material";
import { FixedSizeList as List } from "react-window";
import FlightRow from "./FlightRow";
import type { CSSProperties } from "react";
import type { Flight } from "../types/type";

interface FlightTableProps {
  flights: Flight[];
  updateFlight: (updated: Flight) => void;
  toggleStatus: (id: string) => void;
  deleteFlights: (ids: string[]) => void;
  height: number;
}

const FlightTable = ({
  flights,
  updateFlight,
  toggleStatus,
  deleteFlights,
  height,
}: FlightTableProps) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const visibleIds = new Set(flights.map(f => f.id));
    setSelectedIds(prev => new Set(Array.from(prev).filter(id => visibleIds.has(id))));
  }, [flights]);

  const selectedCount = selectedIds.size;

  const handleToggleSelected = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleDeleteSelected = () => {
    if (!selectedCount) return;
    deleteFlights(Array.from(selectedIds));
    setSelectedIds(new Set());
  };

  const itemData = useMemo(
    () => ({
      flights,
      selectedIds,
      updateFlight,
      toggleStatus,
      handleToggleSelected,
      deleteFlights,
    }),
    [flights, selectedIds, updateFlight, toggleStatus, deleteFlights]
  );

  const Row = ({
    index,
    style,
    data,
  }: {
    index: number;
    style: CSSProperties;
    data: {
      flights: Flight[];
      selectedIds: Set<string>;
      updateFlight: (updated: Flight) => void;
      toggleStatus: (id: string) => void;
      handleToggleSelected: (id: string) => void;
      deleteFlights: (ids: string[]) => void;
    };
  }) => (
    <FlightRow
      flight={data.flights[index]}
      style={style}
      selected={data.selectedIds.has(data.flights[index].id)}
      onToggleSelected={data.handleToggleSelected}
      updateFlight={data.updateFlight}
      toggleStatus={data.toggleStatus}
      onDelete={id => data.deleteFlights([id])}
    />
  );

  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <Button
          variant="contained"
          color="error"
          onClick={handleDeleteSelected}
          disabled={!selectedCount}
        >
          Delete Selected ({selectedCount})
        </Button>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "42px 1fr 0.8fr 0.8fr 0.9fr 0.9fr 1.1fr 1.1fr 1fr 1.7fr",
          gap: 8,
          padding: "8px 10px",
          border: "1px solid #ddd",
          borderBottom: "none",
          boxSizing: "border-box",
          width: "100%",
          overflow: "hidden",
          fontWeight: 700,
          background: "#f7f7f7",
          fontSize: 13,
        }}
      >
        <div>Select</div>
        <div>Flight No</div>
        <div>Origin</div>
        <div>Destination</div>
        <div>STD</div>
        <div>STA</div>
        <div>Start Date</div>
        <div>End Date</div>
        <div>Status</div>
        <div>Actions</div>
      </div>
      <List
        height={height}
        itemCount={flights.length}
        itemSize={72}
        width="100%"
        itemData={itemData}
        style={{ overflowX: "hidden" }}
      >
        {Row}
      </List>
    </div>
  );
}

export default FlightTable;