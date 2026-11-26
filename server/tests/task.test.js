import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app.js";
import Task from "../src/models/Task.js";

let mongoServer;
let agent;

beforeAll(async () => {
    process.env.JWT_SECRET = "test_secret_key";
    process.env.NODE_ENV = "test";

    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());

    agent = request.agent(app);

    await agent.post("/api/auth/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123"
    });
});

beforeEach(async () => {
    await Task.deleteMany({});
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

describe("Task API", () => {
    test("should reject task creation when title is missing", async () => {
        const response = await agent
            .post("/api/tasks")
            .send({
                description: "Task without a title"
            });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Task title is required");
    });

    test("should successfully update task status", async () => {
        const createResponse = await agent
            .post("/api/tasks")
            .send({
                title: "Complete API integration test",
                description: "Testing status update",
                status: "To Do",
                priority: "Medium"
            });

        expect(createResponse.status).toBe(201);

        const taskId = createResponse.body.task._id;

        const updateResponse = await agent
            .patch(`/api/tasks/${taskId}`)
            .send({
                status: "Done"
            });

        expect(updateResponse.status).toBe(200);
        expect(updateResponse.body.success).toBe(true);
        expect(updateResponse.body.task.status).toBe("Done");
    });
});
