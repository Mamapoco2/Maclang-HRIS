import { useState } from "react";
import { EMPLOYEES, INITIAL_TASKS, seed } from "../data/mockData";
import { withHistory } from "../history";

export function useTasks() {
  const [tasks, setTasks] = useState(() => INITIAL_TASKS.map(seed));
  const [sprints, setSprints] = useState([
    { id: 1, name: "Sprint 1", state: "active" },
    { id: 2, name: "Sprint 2", state: "future" },
  ]);
  const active = sprints.find((s) => s.state === "active");

  const patch = (id, changes) =>
    setTasks((ts) =>
      ts.map((t) =>
        t.id === id ? withHistory(t, { ...t, ...changes }, sprints) : t,
      ),
    );
  const update = (next) => patch(next.id, next);
  const move = (id, status) => {
    const t = tasks.find((x) => x.id === id);
    // an overdue card dropped back on In progress stays overdue
    if (t.status === "Overdue" && status === "In Progress") return;
    patch(id, { status, progress: status === "Completed" ? 100 : t.progress });
  };
  const add = (task) =>
    setTasks((ts) => {
      const n = Math.max(0, ...ts.map((t) => Number(t.id.slice(4)))) + 1;
      return [
        ...ts,
        {
          type: "Task",
          points: 0,
          sprint: null,
          ...task,
          id: `TSK-${String(n).padStart(3, "0")}`,
        },
      ];
    });
  const quickAdd = (title, extra) => {
    const who =
      EMPLOYEES.find((p) => p.id === extra.assignedTo) ?? EMPLOYEES[0];
    add({
      title,
      description: "",
      assignedTo: who.id,
      dept: who.dept,
      priority: "Medium",
      status: "Pending",
      progress: 0,
      dueDate: "",
      createdBy: "Current User",
      createdDate: new Date().toISOString().slice(0, 10),
      comments: [],
      estimatedHours: 0,
      ...extra,
    });
  };
  const completeSprint = (id, target) => {
    setTasks((ts) =>
      ts.map((t) =>
        t.sprint === id && !["Completed", "Cancelled"].includes(t.status)
          ? withHistory(t, { ...t, sprint: target }, sprints)
          : t,
      ),
    );
    setSprints((ss) =>
      ss.map((s) => (s.id === id ? { ...s, state: "closed" } : s)),
    );
  };
  const startSprint = (id) =>
    setSprints((ss) =>
      ss.map((s) => (s.id === id ? { ...s, state: "active" } : s)),
    );
  const createSprint = () =>
    setSprints((ss) => {
      const id = Math.max(...ss.map((s) => s.id)) + 1;
      return [...ss, { id, name: `Sprint ${id}`, state: "future" }];
    });

  return {
    tasks,
    sprints,
    active,
    patch,
    update,
    move,
    add,
    quickAdd,
    startSprint,
    completeSprint,
    createSprint,
  };
}
