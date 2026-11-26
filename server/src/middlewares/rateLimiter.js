import rateLimit from "express-rate-limit";

export const createTaskLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many tasks created. Please wait a minute before adding more."
    }
});