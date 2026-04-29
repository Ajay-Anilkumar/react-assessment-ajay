// components/FlightRow.tsx
import { useEffect, useRef, useState } from "react";
import { Alert, Button, Checkbox, MenuItem, Switch, TextField } from "@mui/material";
import type { CSSProperties } from "react";
import type { Flight } from "../types/type";

interface FlightRowProps {
  flight: Flight;
  style: CSSProperties;
  selected: boolean;
  onToggleSelected: (id: string) => void;
  updateFlight: (updated: Flight) => void;
  toggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

const FlightRow = ({
  flight,
  style,
  selected,
  onToggleSelected,
  updateFlight,
  toggleStatus,
  onDelete,
}: FlightRowProps) => {
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(flight);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const initialRef = useRef(flight);

  useEffect(() => {
    setForm(flight);
    initialRef.current = flight;
  }, [flight]);

  const handleSave = async () => {
    const previous = initialRef.current;
    setLoading(true);
    setError("");
    try {
      await new Promise(res => setTimeout(res, 800));
      if (Math.random() < 0.15) {
        throw new Error("Simulated save failure");
      }
      updateFlight(form);
      initialRef.current = form;
      setEdit(false);
    } catch {
      setForm(previous);
      setError("Save failed. Changes reverted.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setForm(initialRef.current);
    setError("");
    setEdit(false);
  };

  return (
    <div
      style={{
        ...style,
        padding: "0 10px",
        boxSizing: "border-box",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          display: "grid",
          gridTemplateColumns:
            "42px 1fr 0.8fr 0.8fr 0.9fr 0.9fr 1.1fr 1.1fr 1fr 1.7fr",
          gap: 8,
          alignItems: "center",
          border: "1px solid #ddd",
          borderTop: "none",
          padding: "6px 0",
          boxSizing: "border-box",
          width: "100%",
          overflow: "hidden",
          background: "#fff",
          fontSize: 13,
        }}
      >
        <Checkbox checked={selected} onChange={() => onToggleSelected(flight.id)} />
        <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.flightNumber}</div>
        <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.origin}</div>
        <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.destination}</div>
        {edit ? (
          <TextField
            type="time"
            value={form.std}
            InputLabelProps={{ shrink: true }}
            onChange={e => setForm({ ...form, std: e.target.value })}
            size="small"
          />
        ) : (
          <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.std}</div>
        )}
        {edit ? (
          <TextField
            type="time"
            value={form.sta}
            InputLabelProps={{ shrink: true }}
            onChange={e => setForm({ ...form, sta: e.target.value })}
            size="small"
          />
        ) : (
          <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.sta}</div>
        )}
        {edit ? (
          <TextField
            type="date"
            value={form.startDate}
            InputLabelProps={{ shrink: true }}
            onChange={e => setForm({ ...form, startDate: e.target.value })}
            size="small"
          />
        ) : (
          <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.startDate}</div>
        )}
        {edit ? (
          <TextField
            type="date"
            value={form.endDate}
            InputLabelProps={{ shrink: true }}
            onChange={e => setForm({ ...form, endDate: e.target.value })}
            size="small"
          />
        ) : (
          <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{flight.endDate}</div>
        )}
        {edit ? (
          <TextField
            select
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value as Flight["status"] })}
            size="small"
          >
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>
        ) : (
          <div>
            <Switch
              size="small"
              checked={flight.status === "Active"}
              onChange={() => toggleStatus(flight.id)}
            />
            {flight.status}
          </div>
        )}

        <div style={{ display: "flex", gap: 6 }}>
          {edit ? (
            <>
              <Button variant="contained" size="small" onClick={handleSave} disabled={loading}>
                Save
              </Button>
              <Button variant="outlined" size="small" onClick={handleCancel}>
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button variant="contained" size="small" onClick={() => setEdit(true)}>
                Edit
              </Button>
              <Button variant="contained" size="small" color="error" onClick={() => onDelete(flight.id)}>
                Delete
              </Button>
            </>
          )}
        </div>
      </div>
      {error ? <Alert severity="error" sx={{ mt: 1, py: 0 }}>{error}</Alert> : null}
    </div>
  );
}

export default FlightRow;