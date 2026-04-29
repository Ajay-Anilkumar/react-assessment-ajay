import { Button, MenuItem, TextField } from "@mui/material";
import type { Dispatch, SetStateAction } from "react";
import { defaultFlightFilters } from "../types/type";
import type { Flight, FlightFilters } from "../types/type";

interface FiltersProps {
  filters: FlightFilters;
  setFilters: Dispatch<SetStateAction<FlightFilters>>;
  aocOptions: string[];
}

const days = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 7 },
];

const Filters = ({
  filters,
  setFilters,
  aocOptions,
}: FiltersProps) => {
  const setField = <K extends keyof FlightFilters>(
    key: K,
    value: FlightFilters[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        margin: "12px 0",
      }}
    >
      <TextField
        label="From Date"
        type="date"
        value={filters.dateFrom}
        InputLabelProps={{ shrink: true }}
        onChange={e => setField("dateFrom", e.target.value)}
      />
      <TextField
        label="To Date"
        type="date"
        value={filters.dateTo}
        InputLabelProps={{ shrink: true }}
        onChange={e => setField("dateTo", e.target.value)}
      />
      <TextField
        label="Days"
        select
        SelectProps={{ multiple: true }}
        value={filters.days}
        onChange={e => {
          const raw = e.target.value as unknown as Array<number | string>;
          setField(
            "days",
            (raw ?? []).map(value => Number(value)).filter(value => !Number.isNaN(value))
          );
        }}
        style={{ minWidth: 200 }}
      >
        {days.map(day => (
          <MenuItem key={day.value} value={day.value}>
            {day.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Status"
        select
        value={filters.status || ""}
        onChange={e => setField("status", e.target.value as Flight["status"] | "")}
        style={{ minWidth: 100 }}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Active">Active</MenuItem>
        <MenuItem value="Inactive">Inactive</MenuItem>
      </TextField>
      <TextField
        label="AOC"
        select
        value={filters.aoc}
        onChange={e => setField("aoc", e.target.value)}
        style={{ minWidth: 120 }}
      >
        <MenuItem value="">All</MenuItem>
        {aocOptions.map(aoc => (
          <MenuItem key={aoc} value={aoc}>
            {aoc}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Body Type"
        select
        value={filters.bodyType}
        onChange={e =>
          setField("bodyType", e.target.value as Flight["bodyType"] | "")
        }
        style={{ minWidth: 160 }}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="narrow_body">narrow_body</MenuItem>
        <MenuItem value="wide_body">wide_body</MenuItem>
      </TextField>

      <Button onClick={() => setFilters(defaultFlightFilters)}>
        Clear All
      </Button>
    </div>
  );
}

export default Filters;