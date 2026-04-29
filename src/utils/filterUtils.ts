// utils/filterUtils.ts

import type { Flight } from "../types/type";
import type { FlightFilters } from "../types/type";

export const applyFilters = (flights: Flight[], filters: FlightFilters) => {
  return flights.filter(f => {
    const {
      dateFrom,
      dateTo,
      days,
      status,
      aoc,
      bodyType,
    } = filters;

    const normalizedFrom =
      dateFrom && dateTo && dateFrom > dateTo ? dateTo : dateFrom;
    const normalizedTo =
      dateFrom && dateTo && dateFrom > dateTo ? dateFrom : dateTo;

    const matchDateFrom = !normalizedFrom || f.endDate >= normalizedFrom;
    const matchDateTo = !normalizedTo || f.startDate <= normalizedTo;
    const matchDate = matchDateFrom && matchDateTo;

    const matchDays =
      !days?.length ||
      f.daysOfOperation.some(d => days.includes(d));

    const matchStatus = !status || f.status === status;

    const matchAoc = !aoc || f.aoc === aoc;

    const matchBody = !bodyType || f.bodyType === bodyType;

    return (
      matchDate &&
      matchDays &&
      matchStatus &&
      matchAoc &&
      matchBody
    );
  });
};

export const applySearch = (flights: Flight[], search: string) => {
  if (!search) return flights;

  return flights.filter(f =>
    [f.flightNumber, f.origin, f.destination]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );
};