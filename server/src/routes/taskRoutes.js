import express from "express";
import {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} from "../controllers/taskController.js";
import validate from "../middlewares/validate.js";
import { createTaskSchema, updateTaskSchema } from "../validators/taskValidator.js";
import { protect } from "../middlewares/auth.js";
import { createTaskLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.use(protect);

router.route("/")
    .post(createTaskLimiter, validate(createTaskSchema), createTask)
    .get(getTasks);

router.route("/:id")
    .patch(validate(updateTaskSchema), updateTask)
    .delete(deleteTask);

export default router;