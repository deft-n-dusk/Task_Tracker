import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1C5296",
            light: "#1E95C1",
            dark: "#153E73",
            contrastText: "#FFFFFF"
        },
        secondary: {
            main: "#1E95C1"
        },
        background: {
            default: "#F8FAFC",
            paper: "#FFFFFF"
        },
        text: {
            primary: "#0F172A",
            secondary: "#64748B"
        },
        divider: "#E2E8F0"
    },
    typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif',
        button: { textTransform: "none", fontWeight: 600 }
    },
    shape: { borderRadius: 10 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: { boxShadow: "none", "&:hover": { boxShadow: "none" } }
            }
        },
        MuiPaper: {
            styleOverrides: { root: { backgroundImage: "none" } }
        }
    }
});

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
                <AuthProvider>
                    <App />
                    <ToastContainer position="bottom-right" autoClose={2800} hideProgressBar />
                </AuthProvider>
            </BrowserRouter>
        </ThemeProvider>
    </React.StrictMode>
);