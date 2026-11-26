import { Box, Button, Typography } from "@mui/material";
import { AccessTimeOutlined } from "@mui/icons-material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const handleLogout = async () => {
        try {
            await logout();
            toast.success("Logged out successfully");
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Logout failed");
        }
    };

    const navLinkSx = (active) => ({
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 1.5,
        py: 0.75,
        borderRadius: "8px",
        fontSize: "0.85rem",
        fontWeight: 600,
        color: active ? "#1C5296" : "#64748B",
        bgcolor: active ? "#EFF6FF" : "transparent",
        "&:hover": { color: "#1C5296", bgcolor: "#F8FAFC" }
    });

    return (
        <Box component="header" sx={{ borderBottom: "1px solid #E2E8F0", bgcolor: "#FFFFFF" }}>
            <Box
                sx={{
                    maxWidth: 960,
                    mx: "auto",
                    px: { xs: 2.5, sm: 4 },
                    height: 64,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Box component={Link} to="/dashboard" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
                        <Box
                            component="img"
                            src="/TaskTracker.svg"
                            alt="Planner"
                            sx={{ width: 28, height: 28, borderRadius: "7px", display: "block" }}
                        />
                        <Typography sx={{ fontWeight: 700, fontSize: "1.15rem", letterSpacing: "-0.02em", color: "#0F172A" }}>
                            Planner<Box component="span" sx={{ color: "#1E95C1" }}>.</Box>
                        </Typography>
                    </Box>

                    <Box component="nav" sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        <Box component={Link} to="/dashboard" sx={navLinkSx(pathname === "/dashboard")}>
                            Tasks
                        </Box>
                        <Box component={Link} to="/scheduled" sx={navLinkSx(pathname === "/scheduled")}>
                            <AccessTimeOutlined sx={{ fontSize: 16 }} />
                            <span>Scheduled</span>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    {user?.name && (
                        <Typography sx={{ display: { xs: "none", md: "block" }, fontSize: "0.85rem", fontWeight: 500, color: "#475569" }}>
                            {user.name}
                        </Typography>
                    )}

                    <Button
                        size="small"
                        variant="outlined"
                        onClick={handleLogout}
                        sx={{
                            height: 34,
                            px: 1.75,
                            borderRadius: "8px",
                            borderColor: "#CBD5E1",
                            color: "#334155",
                            fontSize: "0.82rem",
                            "&:hover": { borderColor: "#1C5296", color: "#1C5296", bgcolor: "#F0F7FF" }
                        }}
                    >
                        Log out
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default Navbar;