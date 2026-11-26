import { useMemo, useState } from "react";
import { Box, Button, Dialog, Divider, IconButton, Typography } from "@mui/material";
import { Add, Close } from "@mui/icons-material";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";
import ConfirmDialog from "../components/ConfirmDialog";
import { ErrorState, LoadingState } from "../components/States";
import { useTasks } from "../hooks/useTasks";

const priorityRank = { High: 3, Medium: 2, Low: 1 };

const Dashboard = () => {
    const {
        tasks,
        statusFilter,
        setStatusFilter,
        loading,
        error,
        fetchTasks,
        addTask,
        editTask,
        removeTask
    } = useTasks();

    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [formOpen, setFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const stats = useMemo(() => {
        const total = tasks.length;
        const inProgress = tasks.filter((t) => t.status === "In Progress").length;
        const done = tasks.filter((t) => t.status === "Done").length;
        return { total, inProgress, done };
    }, [tasks]);

    const visibleTasks = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const filtered = q
            ? tasks.filter(
                  (t) =>
                      t.title?.toLowerCase().includes(q) ||
                      t.description?.toLowerCase().includes(q)
              )
            : tasks;

        return [...filtered].sort((a, b) => {
            if (sortBy === "priority-high") {
                return (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0);
            }
            if (sortBy === "priority-low") {
                return (priorityRank[a.priority] || 0) - (priorityRank[b.priority] || 0);
            }
            const timeA = new Date(a.createdAt || 0).getTime();
            const timeB = new Date(b.createdAt || 0).getTime();
            return sortBy === "newest" ? timeB - timeA : timeA - timeB;
        });
    }, [tasks, searchQuery, sortBy]);

    const handleCreate = async (formData) => {
        try {
            setSubmitting(true);
            await addTask(formData);
            setFormOpen(false);
            const isFuture = formData.scheduledFor && new Date(formData.scheduledFor) > new Date();
            toast.success(isFuture ? "Task scheduled! View it in the Scheduled tab." : "Task created successfully");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to create task");
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdate = async (formData) => {
        try {
            setSubmitting(true);
            await editTask(editingTask._id, formData);
            setEditingTask(null);
            toast.success("Task updated successfully");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update task");
        } finally {
            setSubmitting(false);
        }
    };

    const handleStatusChange = async (taskId, status) => {
        try {
            await editTask(taskId, { status });
            toast.success("Task status updated");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update status");
        }
    };

    const handleDelete = async () => {
        try {
            setSubmitting(true);
            await removeTask(deletingTask._id);
            setDeletingTask(null);
            toast.success("Task deleted successfully");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to delete task");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", display: "flex", flexDirection: "column" }}>
            <Navbar />

            <Box
                component="main"
                sx={{
                    flex: 1,
                    width: "100%",
                    maxWidth: 960,
                    mx: "auto",
                    px: { xs: 2.5, sm: 4 },
                    pt: { xs: 3.5, sm: 5 },
                    pb: 6
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "center" },
                        gap: 2,
                        mb: 3.5
                    }}
                >
                    <Box>
                        <Typography
                            component="h1"
                            sx={{ fontSize: { xs: "1.6rem", sm: "1.9rem" }, fontWeight: 700, letterSpacing: "-0.02em", color: "#0F172A" }}
                        >
                            My Tasks
                        </Typography>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mt: 0.75, fontSize: "0.84rem", color: "#64748B" }}>
                            <span>
                                <strong style={{ color: "#1C5296" }}>{stats.total}</strong> total
                            </span>
                            <span>·</span>
                            <span>
                                <strong style={{ color: "#1E95C1" }}>{stats.inProgress}</strong> in progress
                            </span>
                            <span>·</span>
                            <span>
                                <strong style={{ color: "#0F172A" }}>{stats.done}</strong> completed
                            </span>
                        </Box>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<Add sx={{ fontSize: 18 }} />}
                        onClick={() => setFormOpen(true)}
                        sx={{
                            height: 40,
                            px: 2.25,
                            borderRadius: "8px",
                            bgcolor: "#1C5296",
                            fontSize: "0.85rem",
                            "&:hover": { bgcolor: "#153E73" }
                        }}
                    >
                        New task
                    </Button>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", md: "center" },
                        gap: 2,
                        mb: 2
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography sx={{ fontSize: "1.05rem", fontWeight: 600, color: "#0F172A" }}>
                            Task List
                        </Typography>
                        <Box
                            sx={{
                                px: 1.1,
                                py: 0.15,
                                borderRadius: "999px",
                                bgcolor: "#E0F2FE",
                                color: "#1C5296",
                                fontSize: "0.75rem",
                                fontWeight: 700
                            }}
                        >
                            {visibleTasks.length}
                        </Box>
                    </Box>

                    <TaskFilters
                        statusFilter={statusFilter}
                        onFilterChange={setStatusFilter}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                    />
                </Box>

                <Divider sx={{ borderColor: "#E2E8F0", mb: 2.5 }} />

                {loading ? (
                    <LoadingState />
                ) : error ? (
                    <ErrorState message={error} onRetry={fetchTasks} />
                ) : (
                    <TaskList
                        tasks={visibleTasks}
                        onStatusChange={handleStatusChange}
                        onEdit={setEditingTask}
                        onDelete={setDeletingTask}
                        onCreateClick={() => setFormOpen(true)}
                        hasActiveFilter={Boolean(statusFilter || searchQuery.trim())}
                    />
                )}
            </Box>

            <Dialog
                open={formOpen || Boolean(editingTask)}
                onClose={() => {
                    if (!submitting) {
                        setFormOpen(false);
                        setEditingTask(null);
                    }
                }}
                fullWidth
                maxWidth="sm"
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: "16px",
                            p: { xs: 3, sm: 3.5 },
                            maxWidth: 480,
                            overflowX: "hidden",
                            bgcolor: "#FFFFFF",
                            border: "1px solid #E2E8F0"
                        }
                    },
                    backdrop: {
                        sx: { backgroundColor: "rgba(15, 23, 42, 0.45)" }
                    }
                }}
            >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
                    <Typography sx={{ fontSize: "1.25rem", fontWeight: 700, color: "#0F172A" }}>
                        {editingTask ? "Edit task" : "Create a task"}
                    </Typography>

                    <IconButton
                        size="small"
                        disabled={submitting}
                        onClick={() => {
                            setFormOpen(false);
                            setEditingTask(null);
                        }}
                        sx={{ color: "#64748B", "&:hover": { bgcolor: "#F1F5F9", color: "#0F172A" } }}
                    >
                        <Close sx={{ fontSize: 19 }} />
                    </IconButton>
                </Box>

                <TaskForm
                    key={editingTask?._id || "new-task"}
                    initialData={editingTask}
                    onSubmit={editingTask ? handleUpdate : handleCreate}
                    onCancel={() => {
                        setFormOpen(false);
                        setEditingTask(null);
                    }}
                    submitting={submitting}
                />
            </Dialog>

            <ConfirmDialog
                open={Boolean(deletingTask)}
                title="Delete task"
                message={`Are you sure you want to delete "${deletingTask?.title}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                onCancel={() => setDeletingTask(null)}
                loading={submitting}
            />
        </Box>
    );
};

export default Dashboard;