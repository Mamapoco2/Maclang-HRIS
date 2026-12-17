import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { PRIORITY_META, STATUSES } from "../constants";
import { getAssignee, formatDate, formatSchedule, statusLabel } from "../utils";
import { Pick } from "./common/Pick";
import { Avatar } from "./common/Avatar";
import { TYPES, TypeIcon } from "./common/TypeIcon";
import { DetailRow } from "./DetailRow";

export function IssueModal({
  task,
  directory,
  canManage,
  onClose,
  onUpdate,
  onComment,
  onAddSubtask,
  onToggleSubtask,
}) {
  const [text, setText] = useState("");
  const [tab, setTab] = useState("Comments");
  const emp = getAssignee(task);
  const [progress, setProgress] = useState(task.progress);
  const members = directory.employees.filter((p) =>
    p.department_ids.includes(task.departmentId),
  );

  useEffect(() => {
    setProgress(task.progress);
  }, [task.progress]);

  const commitProgress = () => {
    if (progress !== task.progress) onUpdate({ ...task, progress });
  };
  const field = "w-full rounded border border-border bg-card px-2 py-1 text-sm";

  const addComment = async () => {
    if (!text.trim()) return;
    if (await onComment(task.id, text.trim())) setText("");
  };

  const [sub, setSub] = useState("");
  const subtasks = task.subtasks ?? [];
  const addSub = async () => {
    if (!sub.trim()) return;
    if (await onAddSubtask(task.id, sub.trim())) setSub("");
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        aria-describedby={undefined}
        className="max-w-[960px] max-h-[90vh] overflow-auto p-6 sm:p-8"
      >
        <DialogTitle className="sr-only">{task.title}</DialogTitle>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <TypeIcon type={task.type} />
          <Pick
            aria-label="Issue type"
            value={task.type}
            disabled={!canManage}
            onChange={(e) => onUpdate({ ...task, type: e.target.value })}
            className="border-none bg-transparent text-xs cursor-pointer"
          >
            {Object.keys(TYPES).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </Pick>
          {task.key}
        </div>
        <div className="grid md:grid-cols-[1fr_320px] gap-8">
          <div className="min-w-0">
            <Input
              aria-label="Summary"
              defaultValue={task.title}
              readOnly={!canManage}
              onBlur={(e) => {
                const v = e.target.value.trim();
                if (v && v !== task.title) onUpdate({ ...task, title: v });
                else e.target.value = task.title;
              }}
              onKeyDown={(e) => e.key === "Enter" && e.target.blur()}
              className="w-full text-2xl font-semibold mb-4 px-1 rounded border border-transparent hover:bg-muted focus:border-primary focus:bg-card"
            />
            <h3 className="text-sm font-semibold mb-1">Description</h3>
            <Textarea
              aria-label="Description"
              defaultValue={task.description}
              readOnly={!canManage}
              placeholder="Add a description…"
              rows={3}
              onBlur={(e) =>
                e.target.value !== task.description &&
                onUpdate({ ...task, description: e.target.value })
              }
              className="w-full text-sm mb-5 px-1 py-1 rounded border border-transparent hover:bg-muted focus:border-primary focus:bg-card"
            />
            <h3 className="text-sm font-semibold mb-2">
              Subtasks{" "}
              {subtasks.length > 0 &&
                `(${subtasks.filter((x) => x.done).length}/${subtasks.length} done)`}
            </h3>
            {subtasks.map((x) => (
              <label
                key={x.id}
                className="flex gap-2 text-sm py-1 border-b border-border"
              >
                <Checkbox
                  checked={x.done}
                  onCheckedChange={() => onToggleSubtask(task.id, x.id, !x.done)}
                />
                <span
                  className={x.done ? "line-through text-muted-foreground" : ""}
                >
                  {x.title}
                </span>
              </label>
            ))}
            <Input
              value={sub}
              onChange={(e) => setSub(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSub()}
              placeholder="Add a subtask and press Enter"
              className={`${field} mt-2 mb-6`}
            />
            {task.sprintHistory.length > 0 && (
              <>
                <h3 className="text-sm font-semibold mb-2">Sprint history</h3>
                <div className="text-sm mb-6">
                  {task.sprintHistory.map((h) => (
                    <p key={h.id} className="mb-1">
                      <b>{h.sprintName}</b> ({formatSchedule(h.startAt)} to{" "}
                      {formatSchedule(h.endAt)}) not finished:{" "}
                      {statusLabel(h.statusAtClose)}, {h.progressAtClose}%.
                      Moved to {h.movedTo}.
                    </p>
                  ))}
                </div>
              </>
            )}
            <h3 className="text-sm font-semibold mb-2">Activity</h3>
            <div className="flex gap-1 mb-4">
              {["Comments", "History"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-3 py-1 rounded text-xs font-medium border-none cursor-pointer ${tab === t ? "bg-accent text-primary" : "bg-muted text-muted-foreground"}`}
                >
                  {t}
                </button>
              ))}
            </div>
            {tab === "History" ? (
              <div className="text-sm">
                {(task.history ?? []).map((h) => (
                  <p key={h.id}>
                    <b>{h.actor}</b> {h.text}{" "}
                    <span className="text-xs text-muted-foreground">
                      {h.at}
                    </span>
                  </p>
                ))}
                <p>
                  <b>{task.createdBy}</b> created this issue{" "}
                  <span className="text-xs text-muted-foreground">
                    {formatDate(task.createdDate)}
                  </span>
                </p>
              </div>
            ) : (
              <>
                <div className="flex gap-2 mb-4">
                  <Avatar initials="CU" size="lg" />
                  <Input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addComment()}
                    placeholder="Add a comment…"
                    className={field}
                  />
                  <Button size="sm" onClick={addComment}>
                    Save
                  </Button>
                </div>
                {task.comments.map((c) => (
                  <div key={c.id} className="flex gap-2 mb-4">
                    <Avatar initials={c.avatar} size="lg" />
                    <div className="text-sm">
                      <b>{c.author}</b>{" "}
                      <span className="text-xs text-muted-foreground">
                        {c.date}
                      </span>
                      <p className="m-0 mt-1">{c.text}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
          <aside>
            <Pick
              aria-label="Status"
              value={task.rawStatus}
              onChange={(e) =>
                onUpdate({
                  ...task,
                  status: e.target.value,
                  progress:
                    e.target.value === "Completed" ? 100 : task.progress,
                })
              }
              className="mb-4 rounded bg-accent text-accent-foreground border-none px-3 py-2 text-sm font-semibold cursor-pointer"
            >
              {STATUSES.filter(([v]) => v !== "Overdue").map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </Pick>
            <div className="bg-muted rounded-2xl p-4 flex flex-col gap-1">
              <h3 className="text-sm font-semibold mt-0 mb-2">Details</h3>
              <DetailRow label="Assignee">
                <Pick
                  value={task.assignedTo}
                  disabled={!canManage}
                  onChange={(e) =>
                    onUpdate({
                      ...task,
                      assignedTo: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                  className={field}
                >
                  <option value="">Unassigned</option>
                  {members.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </Pick>
              </DetailRow>
              <DetailRow label="Priority">
                <Pick
                  value={task.priority}
                  disabled={!canManage}
                  onChange={(e) =>
                    onUpdate({ ...task, priority: e.target.value })
                  }
                  className={field}
                >
                  {Object.keys(PRIORITY_META).map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </Pick>
              </DetailRow>
              <DetailRow label="Story points">
                <Pick
                  value={task.points}
                  disabled={!canManage}
                  onChange={(e) =>
                    onUpdate({ ...task, points: Number(e.target.value) })
                  }
                  className={field}
                >
                  {[0, 1, 2, 3, 5, 8, 13].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </Pick>
              </DetailRow>
              <DetailRow label="Department">{task.dept}</DetailRow>
              <DetailRow label="Reporter">{task.createdBy}</DetailRow>
              <DetailRow label="Due date">{formatDate(task.dueDate)}</DetailRow>
              <DetailRow label="Estimate">
                {task.estimatedHours ? `${task.estimatedHours}h` : "None"}
              </DetailRow>
              <DetailRow label={`Progress ${progress}%`}>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  onPointerUp={commitProgress}
                  onKeyUp={commitProgress}
                  className="w-full"
                />
              </DetailRow>
              <p className="text-xs text-muted-foreground mb-0">
                {emp.name}, {emp.dept}
              </p>
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}
