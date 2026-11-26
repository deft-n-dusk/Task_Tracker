import { useCallback, useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "../api/taskApi";

export const useTasks = ({ scheduled = false, limit = 5 } = {}) => {
    const [tasks, setTasks] = useState([]);
    const [statusFilter, setStatusFilter] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({ page: 1, limit, totalTasks: 0, totalPages: 1 });
    const [stats, setStats] = useState({ total: 0, inProgress: 0, done: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery);
            setPage(1);
        }, 350);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleStatusChange = (value) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleSortChange = (value) => {
        setSortBy(value);
        setPage(1);
    };

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getTasks({
                status: statusFilter,
                search: debouncedSearch,
                sortBy,
                page,
                limit,
                scheduled
            });
            setTasks(data.tasks || []);
            if (data.pagination) setPagination(data.pagination);
            if (data.stats) setStats(data.stats);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load tasks");
        } finally {
            setLoading(false);
        }
    }, [statusFilter, debouncedSearch, sortBy, page, limit, scheduled]);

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
        if (tasks.length === 1 && page > 1) {
            setPage((prev) => prev - 1);
        } else {
            await fetchTasks();
        }
    };

    return {
        tasks,
        stats,
        pagination,
        page,
        setPage,
        statusFilter,
        setStatusFilter: handleStatusChange,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy: handleSortChange,
        loading,
        error,
        fetchTasks,
        addTask,
        editTask,
        removeTask
    };
};