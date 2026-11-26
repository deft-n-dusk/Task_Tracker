import api from "./axios";

export const getTasks = async ({
    status = "",
    search = "",
    sortBy = "newest",
    page = 1,
    limit = 5,
    scheduled = false
} = {}) => {
    const params = { page, limit, sortBy };
    if (status) params.status = status;
    if (search.trim()) params.search = search.trim();
    if (scheduled) params.scheduled = "true";
    const { data } = await api.get("/tasks", { params });
    return data;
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