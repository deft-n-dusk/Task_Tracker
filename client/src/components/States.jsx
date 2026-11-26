import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { AssignmentOutlined, ErrorOutlined } from "@mui/icons-material";

export const LoadingState = () => (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 220, width: "100%" }}>
        <CircularProgress size={28} sx={{ color: "#1C5296" }} />
    </Box>
);

export const EmptyState = ({
    title = "No tasks yet",
    message = "Your list is empty. Create a task to get started.",
    actionLabel = "Create your first task",
    onCreateClick
}) => (
    <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            py: 7,
            px: 2,
            bgcolor: "#FFFFFF",
            border: "1px dashed #CBD5E1",
            borderRadius: "12px"
        }}
    >
        <Box
            sx={{
                width: 44,
                height: 44,
                borderRadius: "10px",
                bgcolor: "#EFF6FF",
                color: "#1C5296",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 1.75
            }}
        >
            <AssignmentOutlined sx={{ fontSize: 22 }} />
        </Box>

        <Typography sx={{ fontSize: "1.05rem", fontWeight: 600, color: "#0F172A", mb: 0.5 }}>
            {title}
        </Typography>

        <Typography sx={{ fontSize: "0.86rem", color: "#64748B", maxWidth: 360, mb: onCreateClick ? 2.25 : 0 }}>
            {message}
        </Typography>

        {onCreateClick && (
            <Button
                variant="contained"
                onClick={onCreateClick}
                sx={{
                    height: 36,
                    px: 2,
                    borderRadius: "8px",
                    bgcolor: "#1C5296",
                    fontSize: "0.84rem",
                    "&:hover": { bgcolor: "#153E73" }
                }}
            >
                {actionLabel}
            </Button>
        )}
    </Box>
);

export const ErrorState = ({ message = "Something went wrong.", onRetry }) => (
    <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            py: 6,
            gap: 1.25
        }}
    >
        <ErrorOutlined sx={{ fontSize: 36, color: "#DC2626" }} />
        <Typography sx={{ fontSize: "1.05rem", fontWeight: 600, color: "#0F172A" }}>
            Unable to load tasks
        </Typography>
        <Typography sx={{ fontSize: "0.85rem", color: "#64748B" }}>
            {message}
        </Typography>

        {onRetry && (
            <Button
                variant="outlined"
                onClick={onRetry}
                sx={{ mt: 1, borderRadius: "8px", borderColor: "#CBD5E1", color: "#1C5296" }}
            >
                Try Again
            </Button>
        )}
    </Box>
);