import { useCallback, useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "../api/taskApi";

export const useTasks = ({ scheduled = false } = {}) => {
    const [tasks, setTasks] = useState([]);
    const [statusFilter, setStatusFilter] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getTasks({ status: statusFilter, scheduled });
            setTasks(data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load tasks");
        } finally {
            setLoading(false);
        }
    }, [statusFilter, scheduled]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const addTask = async (taskData) => {
        const created = await createTask(taskData);
        await fetchTasks();
        return created;
    };

    const editTask = async (taskId, taskData) => {
        const updated = await updateTask(taskId, taskData);
        await fetchTasks();
        return updated;
    };

    const removeTask = async (taskId) => {
        await deleteTask(taskId);
        await fetchTasks();
    };

    return {
        tasks,
        statusFilter,
        setStatusFilter,
        loading,
        error,
        fetchTasks,
        addTask,
        editTask,
        removeTask
    };
};