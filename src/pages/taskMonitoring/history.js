import { getEmployee, statusLabel } from "./utils";

// every field change is written to the issue's history
export const withHistory = (old, next, sprints) => {
  const at = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const show = (k, v) =>
    k === "assignedTo"
      ? getEmployee(v).name
      : k === "status"
        ? statusLabel(v)
        : k === "sprint"
          ? (sprints.find((s) => s.id === v)?.name ?? "Backlog")
          : v;
  const labels = {
    title: "summary",
    description: "description",
    status: "status",
    assignedTo: "assignee",
    priority: "priority",
    points: "story points",
    type: "type",
    sprint: "sprint",
  };
  const entries = Object.keys(labels)
    .filter((k) => old[k] !== next[k])
    .map((k) => ({
      at,
      text:
        k === "description"
          ? "updated the description"
          : `changed ${labels[k]} from ${show(k, old[k])} to ${show(k, next[k])}`,
    }));
  return { ...next, history: [...entries, ...(old.history ?? [])] };
};
