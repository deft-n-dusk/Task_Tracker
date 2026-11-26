import { z } from "zod";

export const registerSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "Name is required")
        .max(50, "Name cannot exceed 50 characters"),

    email: z.string()
        .trim()
        .email("Please enter a valid email address"),

    password: z.string()
        .min(6, "Password must be at least 6 characters")
});

export const loginSchema = z.object({
    email: z.string()
        .trim()
        .email("Please enter a valid email address"),

    password: z.string()
        .min(1, "Password is required")
});
