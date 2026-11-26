import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#F8FAFC",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                px: 3
            }}
        >
            <Typography sx={{ fontWeight: 700, fontSize: "1.15rem", color: "#0F172A", mb: 2 }}>
                Task Tracker<Box component="span" sx={{ color: "#1E95C1" }}>.</Box>
            </Typography>

            <Typography sx={{ fontSize: "4rem", fontWeight: 800, color: "#1C5296", lineHeight: 1 }}>
                404
            </Typography>

            <Typography sx={{ fontSize: "1.35rem", fontWeight: 700, color: "#0F172A", mt: 1.5 }}>
                Page Not Found
            </Typography>

            <Typography sx={{ fontSize: "0.88rem", color: "#64748B", mt: 1, mb: 3, maxWidth: 360 }}>
                The page you're looking for doesn't exist or has been moved.
            </Typography>

            <Button
                variant="contained"
                onClick={() => navigate("/")}
                sx={{
                    height: 40,
                    px: 3,
                    borderRadius: "8px",
                    bgcolor: "#1C5296",
                    "&:hover": { bgcolor: "#153E73" }
                }}
            >
                Back to dashboard
            </Button>
        </Box>
    );
};

export default NotFound;