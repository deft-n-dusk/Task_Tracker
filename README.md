# Task Tracker

A full-stack MERN task management application with authentication, rate limiting, task scheduling, server-side pagination, debounced search, and multi-criteria sorting.

## Live Links

- **Frontend (Vercel):** https://task-trackerr-web.vercel.app
- **Backend API (Render):** https://task-tracker-api-98ie.onrender.com

### Demo Account (Live App)
- **Email:** `tester@test.com`
- **Password:** `123456`

> **Note:** The backend runs on Render's free tier and spins down after 15 minutes of inactivity. The first request after an idle period may take 30–50 seconds to wake up.

---

## Tech Stack

- **Frontend:** React 19, Vite, Material UI (MUI), React Router, Axios, React Toastify
- **Backend:** Node.js, Express 5, MongoDB, Mongoose, Zod, JSON Web Tokens (JWT), bcryptjs, express-rate-limit
- **Testing:** Jest, Supertest
- **Deployment:** Vercel (Client) & Render (Server)

---

## Project Structure

```text
Task_Tracker/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/             # Axios client, authApi, and taskApi modules
│   │   ├── components/      # Task cards, modals, filters, navbar, and state views
│   │   ├── context/         # AuthContext for session persistence
│   │   ├── hooks/           # Custom useTasks state and API hook
│   │   └── pages/           # AuthPage, Dashboard, ScheduledTasks, NotFound
│   ├── .env.example
│   └── vercel.json          # SPA client-side routing rewrite
├── server/                  # Express + MongoDB backend
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── controllers/     # Auth and Task route handlers
│   │   ├── middlewares/     # JWT auth guard, Zod validator, rate limiter, error handler
│   │   ├── models/          # User and Task Mongoose schemas
│   │   ├── routes/          # Express API routes
│   │   ├── utils/           # Pagination, priority aggregation, and regex helpers
│   │   └── validators/      # Zod request validation schemas
│   ├── tests/               # Jest + Supertest API integration tests
│   └── .env.example
└── README.md
```

---

## Features & Engineering Decisions

### 1. Authentication & Access Control (Implemented Beyond Scope)
- **HTTP-Only JWT Cookies:** Authentication tokens are stored in `httpOnly` cookies (`SameSite=None; Secure` in production) so client-side JavaScript cannot access them via XSS.
- **Strict User Isolation (IDOR Protection):** Every task query and mutation is scoped to `user: req.user._id`, ensuring users can only view, update, or delete their own tasks.
- **Request Hardening:** Protected by `express-rate-limit` on task creation (`createTaskLimiter`) to prevent spam and abuse by capping requests at **15 tasks per minute per IP** (returning `429 Too Many Requests`), alongside MongoDB `ObjectId` route parameter validation and strict Zod request schemas.

### 2. Task Management & Future Scheduling
- **Full CRUD & Status Workflow:** Create, edit, delete, and track tasks across `To Do`, `In Progress`, and `Done` statuses with `Low`, `Medium`, and `High` priorities, plus live dashboard summary counters.
- **Scheduled Tasks:** Users can schedule tasks for a future date and time (`scheduledFor`) with a due date strictly after the scheduled timestamp. Once the scheduled time arrives, tasks automatically transition into the main **My Tasks** dashboard.

### 3. Server-Side Pagination, Debounced Search & Sorting
- **Pagination:** Server-side pagination (`limit = 5` by default, capped at `50`) keeps payloads lightweight across both active and scheduled task views.
- **Debounced Search:** Frontend search inputs use a `350ms` debounce before querying the backend, where search terms are regex-escaped and matched case-insensitively across `title` and `description`.
- **4-Way Sorting:** Supports `newest`, `oldest`, `priority-high`, and `priority-low` sorting using a MongoDB aggregation pipeline (`$addFields` + `$switch`) to rank priority levels accurately.

### 4. End-to-End Input & Date Validations
- **Field & Length Constraints:** Task titles are trimmed and validated across both the frontend form and backend Zod/Mongoose schemas to require **10–100 characters**, while optional descriptions are capped at **500 characters** and enums restrict `status` (`To Do`, `In Progress`, `Done`) and `priority` (`Low`, `Medium`, `High`).
- **Date & Scheduling Rules:** Enforces that `scheduledFor` timestamps must be strictly in the future and that `dueDate` values cannot be in the past—and must fall strictly *after* the scheduled date when scheduling a task.
- **Payload & Parameter Integrity:** Rejects empty update (`PATCH`) payloads with `400 Bad Request`, validates route `:id` parameters as valid MongoDB `ObjectId`s before querying, and escapes regex special characters in search inputs to prevent malformed queries.

### 5. Isolated API Integration Testing
- **In-Memory Database Isolation:** Backend tests run against an isolated `mongodb-memory-server` instance rather than a live database, ensuring fast, repeatable runs without polluting development or production data.
- **Authenticated End-to-End API Flows:** Uses **Jest** and **Supertest** (`request.agent`) to maintain session cookies across requests—verifying that invalid task creations (such as missing titles) are rejected with `400 Bad Request` and authenticated status updates succeed with `200 OK`.

---

## Local Setup

### Prerequisites
- Node.js (v20 or higher)
- MongoDB Atlas connection string or local MongoDB instance

### 1. Clone the Repository
```bash
git clone https://github.com/deft-n-dusk/Task_Tracker.git
cd Task_Tracker
```

### 2. Configure & Start the Backend (`/server`)
```bash
cd server
npm install
cp .env.example .env
```
Update `server/.env` with your local values:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```
Start the backend server:
```bash
npm run dev
```

### 3. Configure & Start the Frontend (`/client`)
Open a new terminal window:
```bash
cd client
npm install
cp .env.example .env
```
Update `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Running Tests

Backend integration tests are written with **Jest** and **Supertest** covering task creation, validation errors, filtering, and access control:

```bash
cd server
npm test
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user and set HTTP-only JWT cookie |
| `POST` | `/api/auth/login` | Authenticate user and set HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Clear authentication cookie |
| `GET` | `/api/auth/me` | Fetch currently authenticated user |
| `GET` | `/api/tasks` | Fetch paginated tasks (`page`, `limit`, `status`, `search`, `sortBy`, `scheduled`) |
| `POST` | `/api/tasks` | Create an immediate or future-scheduled task |
| `PATCH` | `/api/tasks/:id` | Update task details, status, priority, or dates |
| `DELETE` | `/api/tasks/:id` | Delete a task owned by the logged-in user |

---

## Assumptions & Limitations

- **On-Read Scheduled Task Promotion:** Scheduled tasks are evaluated and moved to the active task list when the user fetches tasks (`GET /api/tasks`), avoiding the overhead of a separate 24/7 background cron worker on free-tier infrastructure.
- **Single-User Ownership:** Tasks are strictly private to each registered account; collaborative task sharing and team workspaces are not part of the current scope.
- **Date Granularity:** Due dates are stored and compared by calendar date (`YYYY-MM-DD`), whereas scheduled tasks use exact date-and-time (`datetime-local`) timestamps.
- **Free-Tier Cold Starts:** Initial API calls after 15 minutes of inactivity experience a cold-start delay on Render.

---

## Future Improvements (With More Time)

1. **Automated Reminders & Notifications:**
   - Send email or in-app notifications **1 day before a task's due date**.
   - Notify users automatically when a **scheduled task moves into the active task list**, powered by a background job queue (e.g., BullMQ + Redis) or scheduled worker.
2. **Short-Lived Access & Refresh Token Rotation:** Upgrade from a single 7-day JWT cookie to a 15-minute access token paired with a rotating refresh token and server-side revocation list.
3. **Recurring Tasks & Subtasks:** Add support for daily/weekly repeating tasks and progress checklists inside individual tasks.
4. **End-to-End Browser Testing & CI/CD:** Add Playwright E2E tests alongside the Jest API suite and run all tests automatically via GitHub Actions on every push.
5. **User Profile & Password Management:** Add a dedicated user profile page, enforce stronger password complexity rules (uppercase, numbers, special characters), and support secure password updates and password-reset flows.