import { useState } from "react";
import { COLUMNS } from "../constants";
import { QuickAdd } from "./common/QuickAdd";
import { TaskCard } from "./TaskCard";

const UNASSIGNED = "unassigned";

const buildLanes = (tasks) => {
  const seen = new Map();
  tasks.forEach((t) => {
    const id = t.assignedTo ?? UNASSIGNED;
    if (!seen.has(id)) seen.set(id, { id, name: t.assignee?.name ?? "Unassigned" });
  });
  return [...seen.values()];
};

export function KanbanBoard({
  tasks,
  group,
  onTaskClick,
  onStatusChange,
  onQuickAdd,
}) {
  const lanes = group ? buildLanes(tasks) : [null];
  const [dragged, setDragged] = useState(null);
  return lanes.map((lane) => (
    <section key={lane?.id ?? "all"}>
      {lane && <h2 className="text-sm font-semibold my-2">{lane.name}</h2>}
      <div className="flex gap-3 overflow-x-auto pb-4 items-stretch">
        {COLUMNS.map(([status, label]) => {
          const list = tasks.filter(
            (t) =>
              (!lane || (t.assignedTo ?? UNASSIGNED) === lane.id) &&
              t.rawStatus === status,
          );
          return (
            <div
              key={status}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragged) onStatusChange(dragged, status);
                setDragged(null);
              }}
              className="flex-1 min-w-[240px] bg-muted rounded-2xl p-2.5 min-h-[160px]"
            >
              <div className="flex items-center gap-2 px-1 py-2 text-sm font-semibold">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: {
                      Pending: "#94A3B8",
                      "In Progress": "#6366F1",
                      Review: "#A855F7",
                      Completed: "#10B981",
                    }[status],
                  }}
                />
                {label}{" "}
                <span className="ml-1 rounded-full bg-border px-2">
                  {list.length}
                </span>
              </div>
              {list.map((t) => (
                <TaskCard
                  key={t.id}
                  task={t}
                  onDragStart={() => setDragged(t.id)}
                  onOpen={() => onTaskClick(t)}
                />
              ))}
              {onQuickAdd && (
                <QuickAdd
                  onAdd={(title) =>
                    onQuickAdd(
                      title,
                      status,
                      lane?.id === UNASSIGNED ? undefined : lane?.id,
                    )
                  }
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  ));
}
