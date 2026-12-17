import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAssignee, formatSchedule, statusLabel } from "../utils";
import { Pick } from "./common/Pick";
import { Avatar } from "./common/Avatar";
import { Priority } from "./common/Priority";
import { TypeIcon } from "./common/TypeIcon";
import { QuickAdd } from "./common/QuickAdd";

const carriedOverTitle = (history) =>
  history
    .map(
      (h) =>
        `${h.sprintName}: ${formatSchedule(h.startAt)} to ${formatSchedule(h.endAt)} (${statusLabel(h.statusAtClose)}, ${h.progressAtClose}%)`,
    )
    .join("\n");

export function Backlog({
  sprints,
  tasks,
  canManage,
  onOpen,
  onMove,
  onQuickAdd,
  onStart,
  onComplete,
  onNewSprint,
}) {
  const [dragged, setDragged] = useState(null);
  const [closing, setClosing] = useState(false);
  const [target, setTarget] = useState("");
  const [starting, setStarting] = useState(null);
  const [schedule, setSchedule] = useState({ startAt: "", endAt: "" });
  const [scheduleError, setScheduleError] = useState("");
  const active = sprints.find((s) => s.state === "active");
  const future = sprints.filter((s) => s.state === "future");

  const openStart = (s) => {
    setSchedule({ startAt: s.startAt, endAt: s.endAt });
    setScheduleError("");
    setStarting(s.id);
  };

  const confirmStart = async (id) => {
    if (!schedule.endAt) {
      setScheduleError("Set the end date and time.");
      return;
    }
    if (new Date(schedule.endAt) <= new Date()) {
      setScheduleError("The end must be in the future.");
      return;
    }
    if (schedule.startAt && schedule.startAt >= schedule.endAt) {
      setScheduleError("The end must be after the start.");
      return;
    }
    if (await onStart(id, schedule)) setStarting(null);
  };

  return (
    <div className="flex flex-col gap-4">
      {[
        ...sprints.filter((s) => s.state !== "closed"),
        { id: null, name: "Backlog" },
      ].map((s) => {
        const list = tasks.filter((t) => t.sprint === s.id);
        return (
          <section
            key={s.id ?? "backlog"}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragged && canManage) onMove(dragged, s.id);
              setDragged(null);
            }}
            className="bg-muted rounded-2xl p-3"
          >
            <div className="flex flex-wrap items-center gap-2 px-1 pb-2">
              <b className="text-sm">{s.name}</b>
              {s.state === "active" && s.endAt && (
                <span className="text-xs text-muted-foreground">
                  {formatSchedule(s.startAt)} to {formatSchedule(s.endAt)}
                </span>
              )}
              <span className="text-xs text-muted-foreground mr-auto">
                {list.length} issues, {list.reduce((n, t) => n + t.points, 0)}{" "}
                points
              </span>
              {canManage && s.state === "future" && starting !== s.id && (
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={!!active || !list.length}
                  onClick={() => openStart(s)}
                >
                  Start sprint
                </Button>
              )}
              {canManage && s.state === "future" && starting === s.id && (
                <>
                  <label className="text-xs flex items-center gap-1">
                    Start
                    <Input
                      type="datetime-local"
                      value={schedule.startAt}
                      onChange={(e) =>
                        setSchedule((v) => ({ ...v, startAt: e.target.value }))
                      }
                      className="h-8 w-auto text-xs"
                    />
                  </label>
                  <label className="text-xs flex items-center gap-1">
                    End
                    <Input
                      type="datetime-local"
                      value={schedule.endAt}
                      onChange={(e) =>
                        setSchedule((v) => ({ ...v, endAt: e.target.value }))
                      }
                      className="h-8 w-auto text-xs"
                    />
                  </label>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => confirmStart(s.id)}
                  >
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setStarting(null)}
                  >
                    Cancel
                  </Button>
                  {scheduleError && (
                    <span className="basis-full text-xs text-[#A32D2D]">
                      {scheduleError}
                    </span>
                  )}
                </>
              )}
              {canManage && s.state === "active" && !closing && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setClosing(true)}
                >
                  Complete sprint
                </Button>
              )}
              {canManage && s.state === "active" && closing && (
                <>
                  <label className="text-xs">
                    Move open issues to{" "}
                    <Pick
                      value={target}
                      onChange={(e) => setTarget(e.target.value)}
                    >
                      <option value="">Backlog</option>
                      {future.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.name}
                        </option>
                      ))}
                    </Pick>
                  </label>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={async () => {
                      if (await onComplete(s.id, target ? Number(target) : null)) {
                        setClosing(false);
                        setTarget("");
                      }
                    }}
                  >
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setClosing(false)}
                  >
                    Cancel
                  </Button>
                </>
              )}
              {canManage && s.id === null && (
                <Button size="sm" variant="secondary" onClick={onNewSprint}>
                  Create sprint
                </Button>
              )}
            </div>
            {list.map((t) => (
              <div
                key={t.id}
                draggable={canManage}
                onDragStart={() => setDragged(t.id)}
                className="flex items-center gap-2 bg-card border border-border rounded-lg mb-1.5 px-3 py-2.5 text-sm hover:shadow-sm transition-shadow"
              >
                <TypeIcon type={t.type} />
                <button
                  onClick={() => onOpen(t.id)}
                  className="flex-1 min-w-0 text-left bg-transparent border-none p-0 cursor-pointer"
                >
                  <span className="text-muted-foreground mr-2">{t.key}</span>
                  {t.title}
                </button>
                {t.sprintHistory.length > 0 && (
                  <span
                    title={carriedOverTitle(t.sprintHistory)}
                    className="hidden sm:inline text-[11px] rounded bg-amber-100 text-amber-800 px-1.5 py-0.5"
                  >
                    Carried over
                    {t.sprintHistory.length > 1
                      ? ` x${t.sprintHistory.length}`
                      : ""}
                  </span>
                )}
                <Pick
                  aria-label={`Sprint for ${t.key}`}
                  value={t.sprint ?? ""}
                  disabled={!canManage}
                  onChange={(e) =>
                    onMove(t.id, e.target.value ? Number(e.target.value) : null)
                  }
                  className="text-xs border-none bg-muted rounded"
                >
                  <option value="">Backlog</option>
                  {sprints
                    .filter((x) => x.state !== "closed")
                    .map((x) => (
                      <option key={x.id} value={x.id}>
                        {x.name}
                      </option>
                    ))}
                </Pick>
                <span className="text-xs hidden sm:inline">
                  {statusLabel(t.status)}
                </span>
                <span className="text-xs rounded-full bg-border px-1.5">
                  {t.points}
                </span>
                <Priority level={t.priority} />
                <Avatar initials={getAssignee(t).avatar} />
              </div>
            ))}
            {canManage && (
              <QuickAdd onAdd={(title) => onQuickAdd(title, s.id)} />
            )}
          </section>
        );
      })}
    </div>
  );
}
