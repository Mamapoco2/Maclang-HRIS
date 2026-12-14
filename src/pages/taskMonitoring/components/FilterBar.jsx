import { Button } from "@/components/ui/button";
import { DEPARTMENTS, EMPLOYEES } from "../data/mockData";
import { PRIORITY_META } from "../constants";
import { Pick } from "./common/Pick";
import { Avatar } from "./common/Avatar";

export function FilterBar({ filters }) {
  const {
    people,
    setPeople,
    priority,
    setPriority,
    dept,
    setDept,
    filtering,
    clear,
  } = filters;
  const select =
    "h-8 rounded border border-border bg-card px-2 text-sm text-muted-foreground cursor-pointer";
  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <div className="flex mr-2 pl-1">
        {EMPLOYEES.map((p) => {
          const on = people.includes(p.id);
          return (
            <button
              key={p.id}
              title={p.name}
              aria-pressed={on}
              onClick={() =>
                setPeople((s) =>
                  on ? s.filter((x) => x !== p.id) : [...s, p.id],
                )
              }
              className={`-ml-1 p-0 rounded-full bg-card cursor-pointer border-2 border-solid ${on ? "border-primary" : "border-white"}`}
            >
              <Avatar initials={p.avatar} size="lg" />
            </button>
          );
        })}
      </div>
      <Pick
        aria-label="Priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className={select}
      >
        <option value="">Priority</option>
        {Object.keys(PRIORITY_META).map((p) => (
          <option key={p}>{p}</option>
        ))}
      </Pick>
      <Pick
        aria-label="Department"
        value={dept}
        onChange={(e) => setDept(e.target.value)}
        className={select}
      >
        <option value="">Department</option>
        {DEPARTMENTS.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </Pick>
      {filtering ? (
        <Button size="sm" variant="ghost" onClick={clear}>
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}
