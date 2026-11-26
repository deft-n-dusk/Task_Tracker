import { Box } from "@mui/material";
import TaskCard from "./TaskCard";
import { EmptyState } from "./States";

const TaskList = ({
    tasks,
    onStatusChange,
    onEdit,
    onDelete,
    onCreateClick,
    hasActiveFilter = false,
    isScheduledView = false,
    emptyTitle,
    emptyMessage,
    emptyActionLabel
}) => {
    if (!tasks.length) {
        return (
            <EmptyState
                title={emptyTitle || (hasActiveFilter ? "No matching tasks" : "No tasks yet")}
                message={
                    emptyMessage ||
                    (hasActiveFilter
                        ? "Try clearing your search or changing the status filter."
                        : "Your list is clear. Add a task when something comes to mind.")
                }
                actionLabel={emptyActionLabel}
                onCreateClick={hasActiveFilter ? undefined : onCreateClick}
            />
        );
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {tasks.map((task) => (
                <TaskCard
                    key={task._id}
                    task={task}
                    onStatusChange={onStatusChange}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    isScheduledView={isScheduledView}
                />
            ))}
        </Box>
    );
};

export default TaskList;