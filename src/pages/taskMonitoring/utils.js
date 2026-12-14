import { EMPLOYEES } from "./data/mockData";
import { STATUSES } from "./constants";

export const getEmployee = (id) =>
  EMPLOYEES.find((e) => e.id === id) || {
    name: "Unassigned",
    avatar: "?",
    dept: "N/A",
  };

export const formatDate = (d) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const statusLabel = (s) => STATUSES.find(([v]) => v === s)?.[1] ?? s;
