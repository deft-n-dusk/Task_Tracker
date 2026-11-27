import { useEffect, useState } from "react";
import { Box, Button, Divider, MenuItem, Select, TextField, Typography } from "@mui/material";
import { Add, KeyboardArrowDown } from "@mui/icons-material";

const initialFormData = {
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    scheduledFor: ""
};

const toLocalDateTimeInput = (isoString) => {
    if (!isoString) return "";
    const d = new Date(isoString);
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().slice(0, 16);
};

const getNextDayStr = (dateStr) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    const next = new Date(y, m - 1, d + 1);
    return next.toLocaleDateString("en-CA");
};

const fieldSx = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "8px",
        bgcolor: "#FFFFFF",
        fontSize: "0.88rem",
        "& fieldset": { borderColor: "#CBD5E1" },
        "&:hover fieldset": { borderColor: "#94A3B8" },
        "&.Mui-focused fieldset": { borderColor: "#1E95C1", borderWidth: "1.5px" }
    }
};

const TaskForm = ({ initialData, onSubmit, onCancel, submitting = false, isScheduledMode = false }) => {
    const [formData, setFormData] = useState(initialFormData);

    useEffect(() => {
        if (initialData) {
            const isFutureSchedule =
                initialData.scheduledFor && new Date(initialData.scheduledFor) > new Date();

            setFormData({
                title: initialData.title || "",
                description: initialData.description || "",
                priority: initialData.priority || "Medium",
                dueDate: initialData.dueDate ? new Date(initialData.dueDate).toISOString().slice(0, 10) : "",
                scheduledFor: isFutureSchedule ? toLocalDateTimeInput(initialData.scheduledFor) : ""
            });
        } else {
            setFormData(initialFormData);
        }
    }, [initialData]);

    const trimmedTitleLength = formData.title.trim().length;
    const isTitleTooShort = trimmedTitleLength > 0 && trimmedTitleLength < 10;

    const todayStr = new Date().toLocaleDateString("en-CA");
    const minDueDate = isScheduledMode && formData.scheduledFor ? getNextDayStr(formData.scheduledFor.slice(0, 10)) : todayStr;
    const isDueNotAfterSchedule = Boolean(
        isScheduledMode && formData.scheduledFor && formData.dueDate && formData.dueDate <= formData.scheduledFor.slice(0, 10)
    );

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (trimmedTitleLength < 10 || isDueNotAfterSchedule) return;
        onSubmit({
            ...formData,
            dueDate: formData.dueDate ? new Date(`${formData.dueDate}T00:00:00`).toISOString() : null,
            scheduledFor: isScheduledMode && formData.scheduledFor ? new Date(formData.scheduledFor).toISOString() : null
        });
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Box sx={{ mb: 2 }}>
                <Typography component="label" htmlFor="task-title-input" sx={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                    Task title <Box component="span" sx={{ color: "#DC2626" }}>*</Box>
                </Typography>
                <TextField
                    id="task-title-input"
                    fullWidth
                    autoFocus
                    name="title"
                    placeholder="What needs to get done? (min 10 characters)"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    error={isTitleTooShort}
                    helperText={isTitleTooShort ? "Task title must be at least 10 characters" : ""}
                    slotProps={{ htmlInput: { minLength: 10, maxLength: 100 } }}
                    sx={fieldSx}
                />
                <Typography sx={{ textAlign: "right", fontSize: "0.72rem", color: "#64748B", mt: 0.5 }}>
                    {formData.title.length}/100
                </Typography>
            </Box>

            <Box sx={{ mb: 2.25 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.75 }}>
                    <Typography component="label" htmlFor="task-desc-input" sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#0F172A" }}>
                        Description
                    </Typography>
                    <Typography sx={{ fontSize: "0.68rem", fontWeight: 600, color: "#94A3B8" }}>
                        OPTIONAL
                    </Typography>
                </Box>
                <TextField
                    id="task-desc-input"
                    fullWidth
                    name="description"
                    placeholder="Add details..."
                    value={formData.description}
                    onChange={handleChange}
                    multiline
                    rows={2}
                    sx={fieldSx}
                />
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: isScheduledMode ? 2.25 : 2.75 }}>
                <Box>
                    <Typography sx={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                        Priority
                    </Typography>
                    <Select
                        fullWidth
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        IconComponent={KeyboardArrowDown}
                        sx={{
                            height: 44,
                            borderRadius: "8px",
                            fontSize: "0.88rem",
                            "& .MuiOutlinedInput-notchedOutline": { borderColor: "#CBD5E1" },
                            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#94A3B8" },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1E95C1", borderWidth: "1.5px" }
                        }}
                    >
                        <MenuItem value="Low">Low</MenuItem>
                        <MenuItem value="Medium">Medium</MenuItem>
                        <MenuItem value="High">High</MenuItem>
                    </Select>
                </Box>

                <Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.75 }}>
                        <Typography component="label" htmlFor="task-due-input" sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#0F172A" }}>
                            Due date
                        </Typography>
                        <Typography sx={{ fontSize: "0.68rem", fontWeight: 600, color: "#94A3B8" }}>
                            OPTIONAL
                        </Typography>
                    </Box>
                    <TextField
                        id="task-due-input"
                        fullWidth
                        name="dueDate"
                        type="date"
                        value={formData.dueDate}
                        onChange={handleChange}
                        error={isDueNotAfterSchedule}
                        helperText={isDueNotAfterSchedule ? "Due date must be after scheduled date" : ""}
                        slotProps={{ htmlInput: { min: minDueDate, max: "9999-12-31" } }}
                        sx={{ ...fieldSx, "& .MuiOutlinedInput-root": { ...fieldSx["& .MuiOutlinedInput-root"], height: 44 } }}
                    />
                </Box>
            </Box>

            {isScheduledMode && (
                <Box sx={{ mb: 2.75 }}>
                    <Typography component="label" htmlFor="task-schedule-input" sx={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                        Schedule for later <Box component="span" sx={{ color: "#DC2626" }}>*</Box>
                    </Typography>
                    <TextField
                        id="task-schedule-input"
                        fullWidth
                        required
                        name="scheduledFor"
                        type="datetime-local"
                        value={formData.scheduledFor}
                        onChange={handleChange}
                        slotProps={{ htmlInput: { min: toLocalDateTimeInput(new Date().toISOString()), max: "9999-12-31T23:59" } }}
                        sx={{ ...fieldSx, "& .MuiOutlinedInput-root": { ...fieldSx["& .MuiOutlinedInput-root"], height: 44 } }}
                    />
                </Box>
            )}

            <Divider sx={{ borderColor: "#E2E8F0", mb: 2.25 }} />

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.25 }}>
                {onCancel && (
                    <Button
                        type="button"
                        variant="outlined"
                        onClick={onCancel}
                        disabled={submitting}
                        sx={{ height: 40, px: 2.25, borderRadius: "8px", borderColor: "#CBD5E1", color: "#334155" }}
                    >
                        Cancel
                    </Button>
                )}
                <Button
                    type="submit"
                    variant="contained"
                    startIcon={!initialData ? <Add sx={{ fontSize: 18 }} /> : null}
                    disabled={submitting || trimmedTitleLength < 10 || (isScheduledMode && !formData.scheduledFor) || isDueNotAfterSchedule}
                    sx={{
                        height: 40,
                        px: 2.5,
                        borderRadius: "8px",
                        bgcolor: "#1C5296",
                        "&:hover": { bgcolor: "#153E73" },
                        "&.Mui-disabled": { bgcolor: "#93C5FD", color: "#FFFFFF" }
                    }}
                >
                    {submitting ? "Saving..." : initialData ? "Save changes" : isScheduledMode ? "Schedule task" : "Create task"}
                </Button>
            </Box>
        </Box>
    );
};

export default TaskForm;