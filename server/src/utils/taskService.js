import Task from "../models/Task.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getPaginatedTasks = async ({ userId, query }) => {
    const now = new Date();
    const isScheduled = query.scheduled === "true";

    if (!isScheduled) {
        await Task.updateMany(
            { user: userId, scheduledFor: { $ne: null, $lte: now } },
            { $set: { scheduledFor: null } }
        );
    }

    const baseFilter = {
        user: userId,
        ...(isScheduled ? { scheduledFor: { $gt: now } } : { scheduledFor: null })
    };

    const filter = { ...baseFilter };
    if (query.status) filter.status = query.status;
    if (query.search?.trim()) {
        const regex = new RegExp(escapeRegex(query.search.trim()), "i");
        filter.$or = [{ title: regex }, { description: regex }];
    }

    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 5));
    const skip = (page - 1) * limit;
    const sortBy = query.sortBy || "newest";

    const totalTasks = await Task.countDocuments(filter);
    let tasks = [];

    if (sortBy === "priority-high" || sortBy === "priority-low") {
        const dir = sortBy === "priority-high" ? -1 : 1;
        tasks = await Task.aggregate([
            { $match: filter },
            {
                $addFields: {
                    priorityRank: {
                        $switch: {
                            branches: [
                                { case: { $eq: ["$priority", "High"] }, then: 3 },
                                { case: { $eq: ["$priority", "Medium"] }, then: 2 },
                                { case: { $eq: ["$priority", "Low"] }, then: 1 }
                            ],
                            default: 0
                        }
                    }
                }
            },
            { $sort: { priorityRank: dir, createdAt: -1 } },
            { $skip: skip },
            { $limit: limit },
            { $project: { priorityRank: 0 } }
        ]);
    } else {
        const sortOption = sortBy === "oldest" ? { createdAt: 1 } : { createdAt: -1 };
        tasks = await Task.find(filter).sort(sortOption).skip(skip).limit(limit);
    }

    const [total, inProgress, done] = isScheduled
        ? [totalTasks, 0, 0]
        : await Promise.all([
              Task.countDocuments(baseFilter),
              Task.countDocuments({ ...baseFilter, status: "In Progress" }),
              Task.countDocuments({ ...baseFilter, status: "Done" })
          ]);

    return {
        tasks,
        pagination: {
            page,
            limit,
            totalTasks,
            totalPages: Math.max(1, Math.ceil(totalTasks / limit))
        },
        stats: { total, inProgress, done }
    };
};t