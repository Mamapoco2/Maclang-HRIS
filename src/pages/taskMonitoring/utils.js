import { STATUSES } from "./constants";

export const getAssignee = (task) =>
  task.assignee || {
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

export const formatSchedule = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

export const statusLabel = (s) => STATUSES.find(([v]) => v === s)?.[1] ?? s;
