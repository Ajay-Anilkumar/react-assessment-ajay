export interface Flight {
  id: string;
  aoc: string;
  flightNumber: string;
  origin: string;
  destination: string;
  std: string;
  sta: string;
  daysOfOperation: number[];
  bodyType: "narrow_body" | "wide_body";
  startDate: string;
  endDate: string;
  status: "Active" | "Inactive";
}

export interface FlightFilters {
  dateFrom: string;
  dateTo: string;
  days: number[];
  status: "" | Flight["status"];
  aoc: string;
  bodyType: "" | Flight["bodyType"];
}

export const defaultFlightFilters: FlightFilters = {
  dateFrom: "",
  dateTo: "",
  days: [],
  status: "",
  aoc: "",
  bodyType: "",
};