import { Badge as UIBadge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getEmployee, formatDate } from "../utils";
import { Avatar } from "./common/Avatar";
import { Priority } from "./common/Priority";
import { TypeIcon } from "./common/TypeIcon";

export const ACCENT = {
  Critical: "border-l-red-600",
  High: "border-l-orange-500",
  Medium: "border-l-amber-400",
  Low: "border-l-sky-400",
};

export function TaskCard({ task, onDragStart, onOpen }) {
  const emp = getEmployee(task.assignedTo);
  const subtasks = task.subtasks ?? [];
  const late = task.status === "Overdue";
  return (
    <Card
      draggable
      role="button"
      tabIndex={0}
      onDragStart={onDragStart}
      onClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
      className={`mb-2.5 cursor-pointer border-l-4 ${ACCENT[task.priority]} transition hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring`}
    >
      <CardContent className="p-3.5 space-y-3">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <TypeIcon type={task.type} />{" "}
          <span className="font-medium">{task.id}</span>
          <span className="ml-auto flex items-center gap-1">
            <Priority level={task.priority} />
            {task.priority}
          </span>
        </div>
        <p className="m-0 text-sm font-semibold leading-snug">{task.title}</p>
        <div className="flex flex-wrap gap-1.5">
          <UIBadge variant="secondary">{task.dept}</UIBadge>
          {late && <UIBadge variant="destructive">Overdue</UIBadge>}
        </div>
        {task.progress > 0 && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full ${task.progress === 100 ? "bg-emerald-500" : "bg-primary"}`}
                style={{ width: `${task.progress}%` }}
              />
            </div>
            {task.progress}%
          </div>
        )}
        <div className="flex items-center gap-3 border-t border-border pt-2.5 text-xs text-muted-foreground">
          {task.dueDate && (
            <span className={late ? "font-semibold text-destructive" : ""}>
              Due {formatDate(task.dueDate).split(",")[0]}
            </span>
          )}
          {subtasks.length > 0 && (
            <span>
              {subtasks.filter((x) => x.done).length}/{subtasks.length} subtasks
            </span>
          )}
          {task.comments.length > 0 && (
            <span>
              {task.comments.length}{" "}
              {task.comments.length === 1 ? "comment" : "comments"}
            </span>
          )}
          <span
            className="ml-auto rounded-full bg-muted px-2 py-0.5 font-medium"
            title="Story points"
          >
            {task.points} pts
          </span>
          <span title={emp.name}>
            <Avatar initials={emp.avatar} size="md" />
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
