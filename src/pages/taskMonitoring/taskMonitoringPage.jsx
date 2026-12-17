import { useEffect, useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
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
import { SingleCombobox } from "@/pages/employees/components/shared/Combobox";
import { TaskList } from "./components/TaskList";
import { TaskMonitoringSkeleton } from "./components/TaskMonitoringSkeleton";
import { useFilters } from "./hooks/useFilters";
import { useTasks } from "./hooks/useTasks";
import { useShortcuts } from "./hooks/useShortcuts";

export default function TaskMonitoringModule() {
  const {
    tasks,
    sprints,
    directory,
    loading,
    error,
    patch,
    update,
    move,
    add,
    quickAdd,
    loadDetail,
    addComment,
    addSubtask,
    toggleSubtask,
    startSprint,
    completeSprint,
    createSprint,
  } = useTasks();
  const [selectedDept, setSelectedDept] = useState(null);
  const { access } = directory;
  const deptId = selectedDept ?? directory.departments[0]?.id ?? null;
  const canCreate = access.can_create;
  const canManage = canCreate && deptId !== null;

  const scopedTasks = useMemo(
    () => (deptId ? tasks.filter((t) => t.departmentId === deptId) : tasks),
    [tasks, deptId],
  );
  const scopedSprints = useMemo(
    () => (deptId ? sprints.filter((s) => s.departmentId === deptId) : sprints),
    [sprints, deptId],
  );
  const active = scopedSprints.find((s) => s.state === "active");

  const filters = useFilters(scopedTasks);
  const { filtered } = filters;
  const [view, setView] = useState("Backlog");
  const [group, setGroup] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const open = tasks.find((t) => t.id === openId);

  const assignees = useMemo(
    () => [
      ...new Map(
        scopedTasks
          .filter((t) => t.assignee)
          .map((t) => [t.assignedTo, t.assignee]),
      ).values(),
    ],
    [scopedTasks],
  );
  const departmentNames = useMemo(
    () => directory.departments.map((d) => d.name),
    [directory.departments],
  );

  useEffect(() => {
    if (openId) loadDetail(openId);
  }, [openId, loadDetail]);

  useShortcuts({
    isIssueOpen: Boolean(openId),
    onCreate: () => canCreate && setShowCreate(true),
    onClose: () => {
      setOpenId(null);
      setShowCreate(false);
    },
  });

  if (loading) {
    return <TaskMonitoringSkeleton />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center gap-2 py-16 text-sm text-destructive">
        <AlertTriangle className="w-4 h-4" />
        {error}
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 bg-card text-foreground p-4 md:p-6">
      <PageHeader
        search={filters.search}
        setSearch={filters.setSearch}
        onCreate={() => setShowCreate(true)}
        canCreate={canCreate}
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

      {directory.departments.length > 0 && (
        <label className="flex items-center gap-2 text-sm mb-3">
          Department
          <div className="min-w-64 max-w-full">
            <SingleCombobox
              fitContent
              value={deptId}
              onChange={(v) => v && setSelectedDept(v)}
              options={directory.departments.map((d) => ({
                value: d.id,
                label: d.name,
              }))}
              placeholder="Select department"
            />
          </div>
        </label>
      )}

      <SummaryCards tasks={scopedTasks} />
      <FilterBar
        filters={filters}
        employees={assignees}
        departments={departmentNames}
      />

      {view === "Backlog" && (
        <Backlog
          sprints={scopedSprints}
          tasks={filtered}
          canManage={canManage}
          onOpen={setOpenId}
          onMove={(id, sprint) => patch(id, { sprint })}
          onQuickAdd={(title, sprint) =>
            quickAdd(title, { sprint, departmentId: deptId })
          }
          onStart={startSprint}
          onComplete={completeSprint}
          onNewSprint={() => createSprint(deptId)}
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
              onQuickAdd={
                canManage
                  ? (title, status, assignedTo) =>
                      quickAdd(title, {
                        status,
                        assignedTo,
                        sprint: active.id,
                        departmentId: deptId,
                        progress: status === "Completed" ? 100 : 0,
                      })
                  : undefined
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
        <AnalyticsView tasks={filtered.length ? filtered : scopedTasks} />
      )}

      {showCreate && (
        <CreateTaskModal
          directory={directory}
          defaultDepartmentId={deptId}
          onClose={() => setShowCreate(false)}
          onSave={async (task) => {
            if (await add(task)) setShowCreate(false);
          }}
        />
      )}
      {open && (
        <IssueModal
          key={open.id}
          task={open}
          directory={directory}
          canManage={access.department_ids.includes(open.departmentId)}
          onClose={() => setOpenId(null)}
          onUpdate={update}
          onComment={addComment}
          onAddSubtask={addSubtask}
          onToggleSubtask={toggleSubtask}
        />
      )}
    </div>
  );
}