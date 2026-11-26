import { z } from "zod";

const optionalDate = z.union([z.iso.datetime(), z.literal("")]).nullable().optional();

const isFutureSchedule = (data) => {
    if (!data.scheduledFor) return true;
    return new Date(data.scheduledFor) > new Date();
};

const isValidDueAfterSchedule = (data) => {
    if (!data.dueDate || !data.scheduledFor) return true;
    const dueDay = new Date(data.dueDate).toISOString().slice(0, 10);
    const scheduledDay = new Date(data.scheduledFor).toISOString().slice(0, 10);
    return dueDay > scheduledDay;
};

export const createTaskSchema = z.object({
    title: z.string({ error: "Task title is required" })
        .trim()
        .min(1, "Task title is required")
        .min(10, "Task title must be at least 10 characters")
        .max(100, "Title cannot exceed 100 characters"),
    description: z.string().trim().max(500).optional().default(""),
    status: z.enum(["To Do", "In Progress", "Done"]).optional(),
    priority: z.enum(["Low", "Medium", "High"]).optional(),
    dueDate: optionalDate,
    scheduledFor: optionalDate
}).refine(
    isFutureSchedule,
    { message: "Scheduled time must be in the future", path: ["scheduledFor"] }
).refine(
    isValidDueAfterSchedule,
    { message: "Due date must be after the scheduled date", path: ["dueDate"] }
);

export const updateTaskSchema = z.object({
    title: z.string({ error: "Task title is required" })
        .trim()
        .min(1, "Task title is required")
        .min(10, "Task title must be at least 10 characters")
        .max(100, "Title cannot exceed 100 characters")
        .optional(),
    description: z.string().trim().max(500).optional(),
    status: z.enum(["To Do", "In Progress", "Done"]).optional(),
    priority: z.enum(["Low", "Medium", "High"]).optional(),
    dueDate: optionalDate,
    scheduledFor: optionalDate
}).refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field is required to update a task" }
).refine(
    isFutureSchedule,
    { message: "Scheduled time must be in the future", path: ["scheduledFor"] }
).refine(
    isValidDueAfterSchedule,
    { message: "Due date must be after the scheduled date", path: ["dueDate"] }
);