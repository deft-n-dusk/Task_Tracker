import api from "./axios";

export const getTasks = async ({ status = "", scheduled = false } = {}) => {
    const params = {};
    if (status) params.status = status;
    if (scheduled) params.scheduled = "true";
    const { data } = await api.get("/tasks", { params });
    return data.tasks;
};

export const createTask = async (taskData) => {
    const { data } = await api.post("/tasks", taskData);
    return data.task;
};

export const updateTask = async (id, taskData) => {
    const { data } = await api.patch(`/tasks/${id}`, taskData);
    return data.task;
};

export const deleteTask = async (id) => {
    const { data } = await api.delete(`/tasks/${id}`);
    return data;
};