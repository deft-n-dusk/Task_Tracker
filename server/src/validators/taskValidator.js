import { z } from "zod";

const optionalDate = z.union([z.iso.datetime(), z.literal("")]).nullable().optional();

export const createTaskSchema = z.object({
    title: z.string({ error: "Task title is required" })
        .trim()
        .min(1, "Task title is required")
        .max(100, "Title cannot exceed 100 characters"),
    description: z.string().trim().max(500).optional().default(""),
    status: z.enum(["To Do", "In Progress", "Done"]).optional(),
    priority: z.enum(["Low", "Medium", "High"]).optional(),
    dueDate: optionalDate,
    scheduledFor: optionalDate
});

export const updateTaskSchema = z.object({
    title: z.string({ error: "Task title is required" })
        .trim()
        .min(1, "Task title is required")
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
);