import { Box, InputAdornment, MenuItem, Select, TextField } from "@mui/material";
import { KeyboardArrowDown, Search, SwapVert } from "@mui/icons-material";

const TaskFilters = ({
    statusFilter,
    onFilterChange,
    searchQuery,
    onSearchChange,
    sortBy,
    onSortChange,
    hideStatusFilter = false
}) => {
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap", width: { xs: "100%", sm: "auto" } }}>
            <TextField
                size="small"
                placeholder="Search tasks"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search sx={{ fontSize: 17, color: "#64748B" }} />
                            </InputAdornment>
                        )
                    }
                }}
                sx={{
                    width: { xs: "100%", sm: 200 },
                    "& .MuiOutlinedInput-root": {
                        height: 38,
                        bgcolor: "#FFFFFF",
                        borderRadius: "8px",
                        fontSize: "0.85rem",
                        "& fieldset": { borderColor: "#CBD5E1" },
                        "&:hover fieldset": { borderColor: "#94A3B8" },
                        "&.Mui-focused fieldset": { borderColor: "#1E95C1", borderWidth: "1.5px" }
                    }
                }}
            />

            {!hideStatusFilter && (
                <Select
                    size="small"
                    value={statusFilter || ""}
                    displayEmpty
                    onChange={(e) => onFilterChange(e.target.value)}
                    IconComponent={KeyboardArrowDown}
                    renderValue={(selected) => (selected ? selected : "All tasks")}
                    sx={{
                        height: 38,
                        minWidth: 135,
                        bgcolor: "#FFFFFF",
                        borderRadius: "8px",
                        fontSize: "0.85rem",
                        fontWeight: 500,
                        "& .MuiOutlinedInput-notchedOutline": { borderColor: "#CBD5E1" },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1E95C1", borderWidth: "1.5px" }
                    }}
                >
                    <MenuItem value="">All tasks</MenuItem>
                    <MenuItem value="To Do">To Do</MenuItem>
                    <MenuItem value="In Progress">In Progress</MenuItem>
                    <MenuItem value="Done">Done</MenuItem>
                </Select>
            )}

            <Select
                size="small"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                IconComponent={KeyboardArrowDown}
                renderValue={(val) => (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <SwapVert sx={{ fontSize: 16, color: "#64748B" }} />
                        <span>
                            {val === "newest" ? "Newest" : val === "oldest" ? "Oldest" : val === "priority-high" ? "High priority" : "Low priority"}
                        </span>
                    </Box>
                )}
                sx={{
                    height: 38,
                    minWidth: 148,
                    bgcolor: "#FFFFFF",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    "& .MuiOutlinedInput-notchedOutline": { borderColor: "#CBD5E1" },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1E95C1", borderWidth: "1.5px" }
                }}
            >
                <MenuItem value="newest">Newest first</MenuItem>
                <MenuItem value="oldest">Oldest first</MenuItem>
                <MenuItem value="priority-high">Priority: High to Low</MenuItem>
                <MenuItem value="priority-low">Priority: Low to High</MenuItem>
            </Select>
        </Box>
    );
};

export default TaskFilters;