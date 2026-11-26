import { Box, Button, Dialog, Typography } from "@mui/material";

const ConfirmDialog = ({
    open,
    title = "Delete task",
    message = "Are you sure you want to continue?",
    onConfirm,
    onCancel,
    loading = false
}) => {
    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onCancel}
            fullWidth
            maxWidth="xs"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: "14px",
                        p: { xs: 3, sm: 3.5 },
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
            <Typography sx={{ fontSize: "1.15rem", fontWeight: 700, color: "#0F172A", mb: 1 }}>
                {title}
            </Typography>

            <Typography sx={{ fontSize: "0.88rem", color: "#64748B", lineHeight: 1.55, mb: 3 }}>
                {message}
            </Typography>

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1.25 }}>
                <Button
                    onClick={onCancel}
                    disabled={loading}
                    variant="outlined"
                    sx={{ height: 38, px: 2, borderRadius: "8px", borderColor: "#CBD5E1", color: "#334155", fontSize: "0.84rem" }}
                >
                    Cancel
                </Button>

                <Button
                    onClick={onConfirm}
                    disabled={loading}
                    variant="contained"
                    sx={{
                        height: 38,
                        px: 2.25,
                        borderRadius: "8px",
                        bgcolor: "#DC2626",
                        color: "#FFFFFF",
                        fontSize: "0.84rem",
                        "&:hover": { bgcolor: "#B91C1C" }
                    }}
                >
                    {loading ? "Deleting..." : "Delete"}
                </Button>
            </Box>
        </Dialog>
    );
};

export default ConfirmDialog;