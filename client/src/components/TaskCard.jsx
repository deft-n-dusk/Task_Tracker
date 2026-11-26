import { Box, IconButton, MenuItem, Select, Tooltip, Typography } from "@mui/material";
import { AccessTimeOutlined, CalendarTodayOutlined, Check, DeleteOutlined, EditOutlined, KeyboardArrowDown } from "@mui/icons-material";

const statusOptions = ["To Do", "In Progress", "Done"];

const priorityStyles = {
    Low: { bg: "#E0F2FE", color: "#0369A1", dot: "#1E95C1" },
    Medium: { bg: "#FEF3C7", color: "#B45309", dot: "#D97706" },
    High: { bg: "#FEE2E2", color: "#B91C1C", dot: "#DC2626" }
};

const TaskCard = ({ task, onStatusChange, onEdit, onDelete, isScheduledView = false }) => {
    const isDone = task.status === "Done";
    const priorityStyle = priorityStyles[task.priority] || priorityStyles.Medium;

    const createdAtFormatted = task.createdAt
        ? new Date(task.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        : null;

    const dueDateFormatted = task.dueDate
        ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        : null;

    const scheduledFormatted = task.scheduledFor
        ? new Date(task.scheduledFor).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
        : null;

    return (
        <Box
            sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                px: { xs: 2, sm: 2.75 },
                py: 2,
                transition: "border-color 0.15s ease",
                "&:hover": { borderColor: "#CBD5E1" }
            }}
        >
            <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, flex: 1, minWidth: 0 }}>
                    {!isScheduledView && (
                        <Box
                            component="button"
                            type="button"
                            aria-label={isDone ? "Mark as To Do" : "Mark as Done"}
                            onClick={() => onStatusChange(task._id, isDone ? "To Do" : "Done")}
                            sx={{
                                mt: "3px",
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                border: isDone ? "1.5px solid #1E95C1" : "1.5px solid #CBD5E1",
                                bgcolor: isDone ? "#1E95C1" : "transparent",
                                color: "#FFFFFF",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                flexShrink: 0,
                                p: 0,
                                "&:hover": { borderColor: "#1E95C1" }
                            }}
                        >
                            {isDone && <Check sx={{ fontSize: 13 }} />}
                        </Box>
                    )}

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                            sx={{
                                fontSize: "0.96rem",
                                fontWeight: 600,
                                color: isDone && !isScheduledView ? "#94A3B8" : "#0F172A",
                                textDecoration: isDone && !isScheduledView ? "line-through" : "none",
                                lineHeight: 1.4
                            }}
                        >
                            {task.title}
                        </Typography>

                        {task.description && (
                            <Typography sx={{ mt: 0.5, fontSize: "0.85rem", color: "#64748B", lineHeight: 1.5 }}>
                                {task.description}
                            </Typography>
                        )}

                        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1.25, mt: 1.5 }}>
                            <Box
                                sx={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 0.75,
                                    px: 1.25,
                                    py: 0.3,
                                    borderRadius: "999px",
                                    bgcolor: priorityStyle.bg,
                                    color: priorityStyle.color,
                                    fontSize: "0.75rem",
                                    fontWeight: 600
                                }}
                            >
                                <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: priorityStyle.dot }} />
                                {task.priority}
                            </Box>

                            {isScheduledView && scheduledFormatted ? (
                                <Box
                                    sx={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 0.6,
                                        px: 1.2,
                                        py: 0.3,
                                        borderRadius: "8px",
                                        bgcolor: "#EFF6FF",
                                        color: "#1C5296",
                                        fontSize: "0.76rem",
                                        fontWeight: 600
                                    }}
                                >
                                    <AccessTimeOutlined sx={{ fontSize: 14 }} />
                                    <span>Activates {scheduledFormatted}</span>
                                </Box>
                            ) : (
                                <Select
                                    size="small"
                                    value={task.status}
                                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                                    IconComponent={KeyboardArrowDown}
                                    sx={{
                                        height: 28,
                                        fontSize: "0.78rem",
                                        fontWeight: 500,
                                        bgcolor: "#F8FAFC",
                                        borderRadius: "8px",
                                        color: "#0F172A",
                                        "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E2E8F0" },
                                        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#CBD5E1" },
                                        "& .MuiSelect-select": { py: 0.25, pl: 1.25, pr: 3 }
                                    }}
                                >
                                    {statusOptions.map((status) => (
                                        <MenuItem key={status} value={status} sx={{ fontSize: "0.82rem" }}>
                                            {status}
                                        </MenuItem>
                                    ))}
                                </Select>
                            )}

                            {createdAtFormatted && (
                                <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, fontSize: "0.78rem", color: "#64748B" }}>
                                    <AccessTimeOutlined sx={{ fontSize: 13 }} />
                                    <span>Created {createdAtFormatted}</span>
                                </Box>
                            )}

                            {dueDateFormatted && (
                                <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, fontSize: "0.78rem", color: "#64748B" }}>
                                    <CalendarTodayOutlined sx={{ fontSize: 13 }} />
                                    <span>Due {dueDateFormatted}</span>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Tooltip title="Edit task">
                        <IconButton
                            size="small"
                            onClick={() => onEdit(task)}
                            sx={{ color: "#64748B", borderRadius: "8px", "&:hover": { bgcolor: "#EFF6FF", color: "#1C5296" } }}
                        >
                            <EditOutlined sx={{ fontSize: 18 }} />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete task">
                        <IconButton
                            size="small"
                            onClick={() => onDelete(task)}
                            sx={{ color: "#64748B", borderRadius: "8px", "&:hover": { bgcolor: "#FEE2E2", color: "#DC2626" } }}
                        >
                            <DeleteOutlined sx={{ fontSize: 18 }} />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>
        </Box>
    );
};

export default TaskCard;