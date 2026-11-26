import mongoose from "mongoose";
import Task from "../models/Task.js";
import { getPaginatedTasks } from "../utils/taskService.js";

const normalizeDates = (data) => ({
    ...data,
    ...(data.dueDate !== undefined && { dueDate: data.dueDate || null }),
    ...(data.scheduledFor !== undefined && { scheduledFor: data.scheduledFor || null })
});

export const createTask = async (req, res, next) => {
    try {
        const taskData = normalizeDates(req.body);

        const task = await Task.create({
            ...taskData,
            user: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

export const getTasks = async (req, res, next) => {
    try {
        const result = await getPaginatedTasks({
            userId: req.user._id,
            query: req.query
        });

        res.status(200).json({
            success: true,
            count: result.tasks.length,
            ...result
        });
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const updateData = normalizeDates(req.body);

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            updateData,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};