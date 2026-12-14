import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreateTaskModal } from "./components/CreateTaskModal";
import { IssueModal } from "./components/IssueModal";
import { KanbanBoard } from "./components/KanbanBoard";
import { Backlog } from "./components/Backlog";
import { AnalyticsView } from "./components/reports/AnalyticsView";
import { SummaryCards } from "./components/SummaryCards";
import { FilterBar } from "./components/FilterBar";
import { PageHeader } from "./components/PageHeader";
import { TaskList } from "./components/TaskList";
import { useFilters } from "./hooks/useFilters";
import { useTasks } from "./hooks/useTasks";
import { useShortcuts } from "./hooks/useShortcuts";

export default function TaskMonitoringModule() {
  const {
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
  } = useTasks();
  const filters = useFilters(tasks);
  const { filtered } = filters;
  const [view, setView] = useState("Backlog");
  const [group, setGroup] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const open = tasks.find((t) => t.id === openId);

  useShortcuts({
    isIssueOpen: Boolean(openId),
    onCreate: () => setShowCreate(true),
    onClose: () => {
      setOpenId(null);
      setShowCreate(false);
    },
  });

  return (
    <div className="w-full min-w-0 bg-card text-foreground p-4 md:p-6">
      <PageHeader
        search={filters.search}
        setSearch={filters.setSearch}
        onCreate={() => setShowCreate(true)}
      />
      <Tabs value={view} onValueChange={setView} className="mb-4">
        <TabsList>
          {["Backlog", "Board", "List", "Reports"].map((v) => (
            <TabsTrigger key={v} value={v}>
              {v}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <SummaryCards tasks={tasks} />
      <FilterBar filters={filters} />

      {view === "Backlog" && (
        <Backlog
          sprints={sprints}
          tasks={filtered}
          onOpen={setOpenId}
          onMove={(id, sprint) => patch(id, { sprint })}
          onQuickAdd={(title, sprint) => quickAdd(title, { sprint })}
          onStart={startSprint}
          onComplete={completeSprint}
          onNewSprint={createSprint}
        />
      )}

      {view === "Board" &&
        (active ? (
          <>
            <label className="flex gap-2 items-center text-sm mb-2">
              <Checkbox
                checked={group}
                onCheckedChange={() => setGroup((g) => !g)}
              />
              Group by assignee ({active.name})
            </label>
            <KanbanBoard
              tasks={filtered.filter((t) => t.sprint === active.id)}
              group={group}
              onTaskClick={(t) => setOpenId(t.id)}
              onStatusChange={move}
              onQuickAdd={(title, status, assignedTo) =>
                quickAdd(title, {
                  status,
                  assignedTo,
                  sprint: active.id,
                  progress: status === "Completed" ? 100 : 0,
                })
              }
            />
          </>
        ) : (
          <p className="text-sm">
            No sprint is running. Open Backlog and start one.
          </p>
        ))}

      {view === "List" && <TaskList tasks={filtered} onOpen={setOpenId} />}

      {view === "Reports" && (
        <AnalyticsView tasks={filtered.length ? filtered : tasks} />
      )}

      {showCreate && (
        <CreateTaskModal
          onClose={() => setShowCreate(false)}
          onSave={(task) => {
            add(task);
            setShowCreate(false);
          }}
        />
      )}
      {open && (
        <IssueModal
          key={open.id}
          task={open}
          onClose={() => setOpenId(null)}
          onUpdate={update}
        />
      )}
    </div>
  );
}
