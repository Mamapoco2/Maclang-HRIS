const OVERDUE_ELIGIBLE = ["Pending", "In Progress"];
const CLOSED = ["Completed", "Cancelled"];

const NUMERIC_FIELDS = new Set(["points", "progress", "estimatedHours"]);

const FIELD_MAP = {
  title: "title",
  description: "description",
  type: "type",
  status: "status",
  priority: "priority",
  points: "points",
  progress: "progress",
  estimatedHours: "estimated_hours",
  startDate: "start_date",
  dueDate: "due_date",
  sprint: "sprint_id",
  assignedTo: "assigned_to",
  departmentId: "department_id",
};

const DIFF_FIELDS = [
  "title",
  "description",
  "type",
  "priority",
  "points",
  "progress",
  "assignedTo",
  "sprint",
];

const stamp = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const shortDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

const todayLocal = () => new Date().toLocaleDateString("en-CA");

const isOverdue = (rawStatus, dueDate) =>
  !CLOSED.includes(rawStatus) && Boolean(dueDate) && dueDate < todayLocal();

const displayStatus = (rawStatus, overdue) =>
  overdue && OVERDUE_ELIGIBLE.includes(rawStatus) ? "Overdue" : rawStatus;

export const mapSprint = (s) => ({
  id: s.id,
  name: s.name,
  goal: s.goal ?? "",
  departmentId: s.department_id ?? null,
  state: s.state,
  startAt: s.start_at ?? "",
  endAt: s.end_at ?? "",
  closedReason: s.closed_reason,
});

export const mapComment = (c) => ({
  id: c.id,
  author: c.author,
  avatar: c.initials,
  text: c.body,
  date: shortDate(c.created_at),
});

const mapSubtask = (s) => ({ id: s.id, title: s.title, done: s.is_done });

const mapSprintHistory = (h) => ({
  id: h.id,
  sprintName: h.sprint_name,
  startAt: h.start_at ?? "",
  endAt: h.end_at ?? "",
  statusAtClose: h.status_at_close,
  progressAtClose: h.progress_at_close,
  movedTo: h.moved_to,
  closedReason: h.closed_reason,
  closedAt: h.closed_at,
});

const mapActivity = (a) => ({
  id: a.id,
  actor: a.actor,
  text: a.description,
  at: stamp(a.created_at),
});

export const mapTask = (t, previous) => {
  const overdue = Boolean(t.is_overdue);

  return {
    id: t.id,
    key: t.key,
    title: t.title,
    description: t.description ?? "",
    type: t.type,
    rawStatus: t.status,
    status: displayStatus(t.status, overdue),
    overdue,
    priority: t.priority,
    points: t.points,
    progress: t.progress,
    estimatedHours: t.estimated_hours,
    startDate: t.start_date ?? "",
    dueDate: t.due_date ?? "",
    sprint: t.sprint_id,
    assignedTo: t.assignee?.id ?? null,
    assignee: t.assignee
      ? {
          id: t.assignee.id,
          name: t.assignee.name,
          avatar: t.assignee.initials,
          dept: t.department?.name ?? "N/A",
        }
      : null,
    departmentId: t.department?.id ?? null,
    dept: t.department?.name ?? "N/A",
    createdBy: t.created_by?.name ?? "Unknown",
    createdDate: t.created_at ? t.created_at.slice(0, 10) : "",
    subtasks: (t.subtasks ?? []).map(mapSubtask),
    comments: (t.comments ?? []).map(mapComment),
    sprintHistory: (t.sprint_history ?? []).map(mapSprintHistory),
    history: t.activities
      ? t.activities.map(mapActivity)
      : (previous?.history ?? []),
  };
};

export const toTaskPayload = (changes) => {
  const payload = {};

  Object.entries(changes).forEach(([key, value]) => {
    const field = FIELD_MAP[key];
    if (!field) return;

    if (value === "" || value === undefined) {
      payload[field] = NUMERIC_FIELDS.has(key) ? 0 : null;
      return;
    }

    payload[field] = NUMERIC_FIELDS.has(key) ? Number(value) : value;
  });

  return payload;
};

export const diffTask = (current, next) => {
  const changes = {};

  DIFF_FIELDS.forEach((key) => {
    if (current[key] !== next[key]) changes[key] = next[key];
  });
  if (current.status !== next.status) changes.status = next.status;

  return changes;
};

export const optimisticTask = (task, changes) => {
  const merged = { ...task, ...changes };
  const rawStatus = changes.status ?? task.rawStatus;
  const overdue = isOverdue(rawStatus, merged.dueDate);

  return {
    ...merged,
    rawStatus,
    overdue,
    status: displayStatus(rawStatus, overdue),
    progress: rawStatus === "Completed" ? 100 : merged.progress,
  };
};
