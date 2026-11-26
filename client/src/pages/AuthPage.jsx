import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Box, Button, InputAdornment, TextField, Typography } from "@mui/material";
import { ArrowForward, EmailOutlined, LockOutlined, PersonOutlined } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const AuthPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { login, register } = useAuth();
    const isRegister = location.pathname === "/register";

    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            if (isRegister) {
                await register(formData);
                toast.success("Account created successfully!");
            } else {
                await login({ email: formData.email, password: formData.password });
                toast.success("Welcome back!");
            }
            navigate("/dashboard", { replace: true });
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong.");
        } finally {
            setSubmitting(false);
        }
    };

    const inputSx = {
        "& .MuiOutlinedInput-root": {
            height: 44,
            borderRadius: "8px",
            bgcolor: "#FFFFFF",
            fontSize: "0.88rem",
            "& fieldset": { borderColor: "#CBD5E1" },
            "&:hover fieldset": { borderColor: "#94A3B8" },
            "&.Mui-focused fieldset": { borderColor: "#1E95C1", borderWidth: "1.5px" }
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#F8FAFC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                px: 2.5,
                py: 4
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: 420,
                    bgcolor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "16px",
                    p: { xs: 3.5, sm: 4.5 },
                    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)"
                }}
            >
                <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25, mb: 3 }}>
                    <Box
                        component="img"
                        src="/TaskTracker.svg"
                        alt="Task Tracker"
                        sx={{ width: 28, height: 28, borderRadius: "7px", display: "block" }}
                    />
                    <Typography sx={{ fontWeight: 700, fontSize: "1.15rem", letterSpacing: "-0.02em", color: "#0F172A" }}>
                        Task Tracker<Box component="span" sx={{ color: "#1E95C1" }}>.</Box>
                    </Typography>
                </Box>

                <Typography component="h1" sx={{ fontSize: "1.55rem", fontWeight: 700, color: "#0F172A", mb: 0.75 }}>
                    {isRegister ? "Create an account" : "Welcome back"}
                </Typography>

                <Typography sx={{ fontSize: "0.86rem", color: "#64748B", mb: 3 }}>
                    {isRegister ? "Sign up to start organizing your tasks." : "Sign in to manage your tasks."}
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                    {isRegister && (
                        <Box sx={{ mb: 2 }}>
                            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                                Full name
                            </Typography>
                            <TextField
                                fullWidth
                                name="name"
                                placeholder="Sonal Tyagi"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutlined sx={{ fontSize: 18, color: "#64748B" }} />
                                            </InputAdornment>
                                        )
                                    }
                                }}
                                sx={inputSx}
                            />
                        </Box>
                    )}

                    <Box sx={{ mb: 2 }}>
                        <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                            Email address
                        </Typography>
                        <TextField
                            fullWidth
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailOutlined sx={{ fontSize: 18, color: "#64748B" }} />
                                        </InputAdornment>
                                    )
                                }
                            }}
                            sx={inputSx}
                        />
                    </Box>

                    <Box sx={{ mb: 3 }}>
                        <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#0F172A", mb: 0.75 }}>
                            Password
                        </Typography>
                        <TextField
                            fullWidth
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            slotProps={{
                                htmlInput: { minLength: isRegister ? 6 : 1 },
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockOutlined sx={{ fontSize: 18, color: "#64748B" }} />
                                        </InputAdornment>
                                    )
                                }
                            }}
                            sx={inputSx}
                        />
                    </Box>

                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={submitting}
                        endIcon={<ArrowForward sx={{ fontSize: 17 }} />}
                        sx={{
                            height: 44,
                            borderRadius: "8px",
                            bgcolor: "#1C5296",
                            fontSize: "0.9rem",
                            "&:hover": { bgcolor: "#153E73" }
                        }}
                    >
                        {submitting ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
                    </Button>
                </Box>

                <Typography sx={{ textAlign: "center", fontSize: "0.82rem", color: "#64748B", mt: 2.5 }}>
                    {isRegister ? "Already have an account? " : "Don't have an account? "}
                    <Box
                        component={Link}
                        to={isRegister ? "/login" : "/register"}
                        sx={{ fontWeight: 600, color: "#1C5296", "&:hover": { color: "#1E95C1" } }}
                    >
                        {isRegister ? "Sign in" : "Register"}
                    </Box>
                </Typography>
            </Box>
        </Box>
    );
};

export default AuthPage;