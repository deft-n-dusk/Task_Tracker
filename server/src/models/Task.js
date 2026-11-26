import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlength: 100,
        minlength: 10,
        trim: true
    },
    description: {
        type: String,
        maxlength: 500,
        trim: true,
        default: ""
    },
    status: {
        type: String,
        enum: ["To Do", "In Progress", "Done"],
        default: "To Do"
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },
    dueDate: {
        type: Date,
        default: null
    },
    scheduledFor: {
        type: Date,
        default: null,
        index: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    }
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
export default Task;