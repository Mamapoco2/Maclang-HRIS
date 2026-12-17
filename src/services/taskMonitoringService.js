import api from "@/api/api";

const BASE = "/task-monitoring";
const PAGE_SIZE = 200;

export const getTaskDirectory = async () => {
  const { data } = await api.get(`${BASE}/meta`);

  return {
    employees: Array.isArray(data?.employees) ? data.employees : [],
    departments: Array.isArray(data?.departments) ? data.departments : [],
    access: {
      is_admin: Boolean(data?.access?.is_admin),
      can_create: Boolean(data?.access?.can_create),
      department_ids: data?.access?.department_ids ?? [],
    },
  };
};

export const getSprints = async () => {
  const { data } = await api.get(`${BASE}/sprints`);

  return Array.isArray(data?.data) ? data.data : [];
};

export const getAllTasks = async () => {
  const tasks = [];
  let page = 1;
  let lastPage = 1;

  do {
    const { data } = await api.get(`${BASE}/tasks`, {
      params: { page, per_page: PAGE_SIZE },
    });

    tasks.push(...(Array.isArray(data?.data) ? data.data : []));
    lastPage = data?.meta?.last_page ?? 1;
    page += 1;
  } while (page <= lastPage);

  return tasks;
};

export const getTask = async (id) => {
  const { data } = await api.get(`${BASE}/tasks/${id}`);

  return data.data;
};

export const createTask = async (payload) => {
  const { data } = await api.post(`${BASE}/tasks`, payload);

  return data.data;
};

export const updateTask = async (id, payload) => {
  const { data } = await api.patch(`${BASE}/tasks/${id}`, payload);

  return data.data;
};

export const addComment = async (id, body) => {
  const { data } = await api.post(`${BASE}/tasks/${id}/comments`, { body });

  return data.data;
};

export const addSubtask = async (id, title) => {
  const { data } = await api.post(`${BASE}/tasks/${id}/subtasks`, { title });

  return data.data;
};

export const updateSubtask = async (id, payload) => {
  const { data } = await api.patch(`${BASE}/subtasks/${id}`, payload);

  return data.data;
};

export const createSprint = async (payload = {}) => {
  const { data } = await api.post(`${BASE}/sprints`, payload);

  return data.data;
};

export const startSprint = async (id, payload) => {
  const { data } = await api.post(`${BASE}/sprints/${id}/start`, payload);

  return data.data;
};

export const completeSprint = async (id, payload) => {
  const { data } = await api.post(`${BASE}/sprints/${id}/complete`, payload);

  return data.data;
};
