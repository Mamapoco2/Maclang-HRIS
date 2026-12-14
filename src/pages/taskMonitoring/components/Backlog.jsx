import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getEmployee, statusLabel } from "../utils";
import { Pick } from "./common/Pick";
import { Avatar } from "./common/Avatar";
import { Priority } from "./common/Priority";
import { TypeIcon } from "./common/TypeIcon";
import { QuickAdd } from "./common/QuickAdd";

export function Backlog({
  sprints,
  tasks,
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
  const active = sprints.find((s) => s.state === "active");
  const future = sprints.filter((s) => s.state === "future");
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
              if (dragged) onMove(dragged, s.id);
              setDragged(null);
            }}
            className="bg-muted rounded-2xl p-3"
          >
            <div className="flex flex-wrap items-center gap-2 px-1 pb-2">
              <b className="text-sm">{s.name}</b>
              <span className="text-xs text-muted-foreground mr-auto">
                {list.length} issues, {list.reduce((n, t) => n + t.points, 0)}{" "}
                points
              </span>
              {s.state === "future" && (
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={!!active || !list.length}
                  onClick={() => onStart(s.id)}
                >
                  Start sprint
                </Button>
              )}
              {s.state === "active" && !closing && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setClosing(true)}
                >
                  Complete sprint
                </Button>
              )}
              {s.state === "active" && closing && (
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
                    onClick={() => {
                      onComplete(s.id, target ? Number(target) : null);
                      setClosing(false);
                      setTarget("");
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
              {s.id === null && (
                <Button size="sm" variant="secondary" onClick={onNewSprint}>
                  Create sprint
                </Button>
              )}
            </div>
            {list.map((t) => (
              <div
                key={t.id}
                draggable
                onDragStart={() => setDragged(t.id)}
                className="flex items-center gap-2 bg-card border border-border rounded-lg mb-1.5 px-3 py-2.5 text-sm hover:shadow-sm transition-shadow"
              >
                <TypeIcon type={t.type} />
                <button
                  onClick={() => onOpen(t.id)}
                  className="flex-1 min-w-0 text-left bg-transparent border-none p-0 cursor-pointer"
                >
                  <span className="text-muted-foreground mr-2">{t.id}</span>
                  {t.title}
                </button>
                <Pick
                  aria-label={`Sprint for ${t.id}`}
                  value={t.sprint ?? ""}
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
                <Avatar initials={getEmployee(t.assignedTo).avatar} />
              </div>
            ))}
            <QuickAdd onAdd={(title) => onQuickAdd(title, s.id)} />
          </section>
        );
      })}
    </div>
  );
}
