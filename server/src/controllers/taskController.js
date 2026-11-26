import Task from "../models/Task.js";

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
        const now = new Date();
        const isScheduled = req.query.scheduled === "true";

        if (!isScheduled) {
            await Task.updateMany(
                { user: req.user._id, scheduledFor: { $ne: null, $lte: now } },
                { $set: { scheduledFor: null } }
            );
        }

        const filter = {
            user: req.user._id,
            ...(isScheduled
                ? { scheduledFor: { $gt: now } }
                : { scheduledFor: null })
        };

        if (req.query.status) {
            filter.status = req.query.status;
        }

        const tasks = await Task.find(filter).sort(
            isScheduled ? { scheduledFor: 1 } : { createdAt: -1 }
        );

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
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