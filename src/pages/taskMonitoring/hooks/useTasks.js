import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import * as service from "@/services/taskMonitoringService";
import {
  diffTask,
  mapComment,
  mapSprint,
  mapTask,
  optimisticTask,
  toTaskPayload,
} from "../taskMapper";

const MAX_TIMER_DELAY = 2_147_000_000;
const EXPIRY_GRACE_MS = 1500;

const errorMessage = (err, fallback) =>
  err?.response?.data?.message ?? fallback;

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [sprints, setSprints] = useState([]);
  const [directory, setDirectory] = useState({
    employees: [],
    departments: [],
    access: { is_admin: false, can_create: false, department_ids: [] },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const tasksRef = useRef(tasks);
  tasksRef.current = tasks;

  const refresh = useCallback(async () => {
    const sprintRows = await service.getSprints();
    const taskRows = await service.getAllTasks();
    setSprints(sprintRows.map(mapSprint));
    setTasks(taskRows.map((t) => mapTask(t)));
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [dir] = await Promise.all([
          service.getTaskDirectory(),
          refresh(),
        ]);
        if (!cancelled) setDirectory(dir);
      } catch (err) {
        if (!cancelled)
          setError(errorMessage(err, "Could not load Task Monitoring."));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const nextExpiry = sprints
    .filter((s) => s.state === "active" && s.endAt)
    .map((s) => new Date(s.endAt).getTime())
    .sort((a, b) => a - b)[0];

  useEffect(() => {
    if (nextExpiry === undefined) return undefined;

    const wait = nextExpiry - Date.now();
    if (wait > MAX_TIMER_DELAY) return undefined;

    const timer = setTimeout(
      () => {
        refresh().catch((err) =>
          toast.error(errorMessage(err, "Could not refresh the sprint board.")),
        );
      },
      Math.max(wait, 0) + EXPIRY_GRACE_MS,
    );

    return () => clearTimeout(timer);
  }, [nextExpiry, refresh]);

  const replaceTask = (id, build) =>
    setTasks((ts) => ts.map((t) => (t.id === id ? build(t) : t)));

  const patch = useCallback(async (id, changes) => {
    const previous = tasksRef.current.find((t) => t.id === id);
    if (!previous) return false;

    replaceTask(id, (t) => optimisticTask(t, changes));

    try {
      const saved = await service.updateTask(id, toTaskPayload(changes));
      replaceTask(id, (t) => mapTask(saved, t));
      return true;
    } catch (err) {
      replaceTask(id, () => previous);
      toast.error(errorMessage(err, "Could not update the issue."));
      return false;
    }
  }, []);

  const update = useCallback(
    (next) => {
      const current = tasksRef.current.find((t) => t.id === next.id);
      if (!current) return Promise.resolve(false);

      const changes = diffTask(current, next);
      if (!Object.keys(changes).length) return Promise.resolve(true);

      return patch(next.id, changes);
    },
    [patch],
  );

  const move = useCallback(
    (id, status) => {
      const task = tasksRef.current.find((t) => t.id === id);
      if (!task || task.rawStatus === status) return;

      patch(id, {
        status,
        progress: status === "Completed" ? 100 : task.progress,
      });
    },
    [patch],
  );

  const add = useCallback(async (task) => {
    try {
      const created = await service.createTask(toTaskPayload(task));
      setTasks((ts) => [...ts, mapTask(created)]);
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not create the issue."));
      return false;
    }
  }, []);

  const quickAdd = useCallback(
    (title, extra = {}) => add({ title, ...extra }),
    [add],
  );

  const loadDetail = useCallback(async (id) => {
    try {
      const detail = await service.getTask(id);
      replaceTask(id, (t) => mapTask(detail, t));
    } catch (err) {
      toast.error(errorMessage(err, "Could not load the issue details."));
    }
  }, []);

  const addComment = useCallback(async (id, text) => {
    try {
      const comment = await service.addComment(id, text);
      replaceTask(id, (t) => ({
        ...t,
        comments: [...t.comments, mapComment(comment)],
      }));
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not save the comment."));
      return false;
    }
  }, []);

  const addSubtask = useCallback(async (id, title) => {
    try {
      const subtask = await service.addSubtask(id, title);
      replaceTask(id, (t) => ({
        ...t,
        subtasks: [
          ...t.subtasks,
          { id: subtask.id, title: subtask.title, done: subtask.is_done },
        ],
      }));
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not add the subtask."));
      return false;
    }
  }, []);

  const toggleSubtask = useCallback(async (taskId, subtaskId, done) => {
    const setDone = (value) =>
      replaceTask(taskId, (t) => ({
        ...t,
        subtasks: t.subtasks.map((s) =>
          s.id === subtaskId ? { ...s, done: value } : s,
        ),
      }));

    setDone(done);

    try {
      await service.updateSubtask(subtaskId, { is_done: done });
    } catch (err) {
      setDone(!done);
      toast.error(errorMessage(err, "Could not update the subtask."));
    }
  }, []);

  const createSprint = useCallback(async (departmentId) => {
    try {
      const sprint = await service.createSprint({ department_id: departmentId });
      setSprints((ss) => [...ss, mapSprint(sprint)]);
    } catch (err) {
      toast.error(errorMessage(err, "Could not create the sprint."));
    }
  }, []);

  const startSprint = useCallback(async (id, { startAt, endAt }) => {
    try {
      const sprint = await service.startSprint(id, {
        start_at: startAt || null,
        end_at: endAt || null,
      });
      setSprints((ss) =>
        ss.map((s) => (s.id === id ? mapSprint(sprint) : s)),
      );
      return true;
    } catch (err) {
      toast.error(errorMessage(err, "Could not start the sprint."));
      return false;
    }
  }, []);

  const completeSprint = useCallback(
    async (id, target) => {
      try {
        await service.completeSprint(id, { target_sprint_id: target });
        await refresh();
        return true;
      } catch (err) {
        toast.error(errorMessage(err, "Could not complete the sprint."));
        return false;
      }
    },
    [refresh],
  );

  return {
    tasks,
    sprints,
    directory,
    loading,
    error,
    refresh,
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
  };
}
