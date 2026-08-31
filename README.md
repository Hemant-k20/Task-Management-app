# TaskRail — Task Management Web Application

A full-stack task management dashboard built with the MERN stack (MongoDB, Express, React, Node.js). Users can register, log in, and create, organize, search, and filter their own personal tasks from a clean, responsive dashboard. Task changes sync live across open tabs/devices via Socket.IO.

---

## 1. Project Description

TaskRail is a production-style task manager built as a college/portfolio project submission. Every user has a private, authenticated workspace: after registering and logging in with a JWT-secured account, they can create tasks with a title, description, status, priority, and due date, then track progress from a statistics dashboard. All task data is scoped per-user at the database and API level, so no user can ever see or modify another user's tasks. The UI is fully responsive (mobile, tablet, desktop) and includes proper loading, empty, and error states throughout.

---

## 2. Implemented Features

- **User registration & login** with hashed passwords (bcrypt)
- **JWT authentication** — token issued on login/register, verified on every protected request
- **Protected routes** — both on the API (Express middleware) and the frontend (React route guards)
- **Full task CRUD** — create, read, update, delete
- **Task fields** — title, description, status (Pending / In Progress / Completed), priority (Low / Medium / High), due date, created date
- **Per-user data isolation** — every task query is scoped to `req.user._id`
- **Search** — by title/description (case-insensitive)
- **Filter** — by status and priority (combinable with search)
- **Dashboard statistics** — total tasks, tasks by status, tasks by priority, overdue count, progress bars
- **Responsive, modern UI** — Tailwind CSS, mobile drawer navigation, adaptive grids
- **Form validation** — client-side (inline field errors) and server-side (`express-validator` + Mongoose schema validation)
- **Error handling** — centralized Express error handler, friendly inline alerts on the frontend, global 401 handling (auto logout on expired/invalid token)
- **Loading, empty, and error states** on every data view
- **REST API** integration between frontend and backend via Axios, with a JWT auto-attached to every request
- **Real-time updates (optional)** — Socket.IO broadcasts `task:created` / `task:updated` / `task:deleted` events to the authenticated user's own session(s), keeping the dashboard and task list live without manual refresh

---

## 3. Tech Stack

**Frontend:** React.js (Create React App), React Router v6, Tailwind CSS, Axios, Socket.IO client

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT (`jsonwebtoken`), bcrypt (`bcryptjs`), `express-validator`, Socket.IO

---

## 4. Project Structure

```
task-management-app/
├── server/                      # Backend (Node.js + Express + MongoDB)
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # register, login, getMe
│   │   └── taskController.js    # CRUD + stats + search/filter
│   ├── middleware/
│   │   ├── auth.js              # JWT protect middleware
│   │   └── errorHandler.js      # centralized error handling + 404
│   ├── models/
│   │   ├── User.js              # User schema (password hashing)
│   │   └── Task.js              # Task schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── utils/
│   │   └── validators.js        # express-validator rule sets
│   ├── .env.example
│   ├── package.json
│   └── server.js                # app entry point + Socket.IO setup
│
├── client/                      # Frontend (React + Tailwind)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js         # Axios instance + JWT interceptor
│   │   │   └── taskService.js   # task API calls
│   │   ├── components/
│   │   │   ├── Alert.js
│   │   │   ├── ConfirmDialog.js
│   │   │   ├── EmptyState.js
│   │   │   ├── Layout.js        # sidebar + mobile nav shell
│   │   │   ├── Loader.js
│   │   │   ├── PrivateRoute.js
│   │   │   ├── StatCard.js
│   │   │   ├── TaskCard.js
│   │   │   ├── TaskFilters.js
│   │   │   └── TaskFormModal.js
│   │   ├── context/
│   │   │   └── AuthContext.js   # auth state, login/register/logout
│   │   ├── hooks/
│   │   │   └── useSocket.js     # Socket.IO connection hook
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js     # stats overview
│   │   │   └── Tasks.js         # full CRUD + search/filter
│   │   ├── App.js               # routes
│   │   ├── index.js
│   │   └── index.css            # Tailwind + design tokens
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

---

## 5. Prerequisites

- Node.js v18 or higher and npm
- MongoDB (choose one):
  - **Local install** — [MongoDB Community Server](https://www.mongodb.com/try/download/community)
  - **MongoDB Atlas** (cloud, free tier) — [Create a free cluster](https://www.mongodb.com/cloud/atlas/register)

---

## 6. Database Setup

### Option A — Local MongoDB

1. Install MongoDB Community Edition for your OS.
2. Start the MongoDB service:
   - macOS (Homebrew): `brew services start mongodb-community`
   - Linux (systemd): `sudo systemctl start mongod`
   - Windows: MongoDB runs as a service automatically after install, or run `mongod` from the install directory.
3. Confirm it's running on the default port `27017`.
4. No manual database/collection creation is needed — Mongoose creates the `task_management_db` database and its collections automatically the first time data is written.

### Option B — MongoDB Atlas (cloud)

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
2. Under **Database Access**, create a database user with a username/password.
3. Under **Network Access**, add your current IP (or `0.0.0.0/0` for development).
4. Click **Connect → Drivers**, copy the connection string, and use it as `MONGO_URI` in `server/.env` (replace `<username>`, `<password>`, and add a database name, e.g. `/task_management_db`).

---

## 7. Environment Variables

### `server/.env` (copy from `server/.env.example`)

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management_db
JWT_SECRET=replace_this_with_a_long_random_secret_string
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:3000
```

### `client/.env` (copy from `client/.env.example`)

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

> Keep `client/.env`'s `REACT_APP_API_URL` pointed at wherever the backend actually runs — this is what makes the frontend and backend URLs match.

---

## 8. Installation Steps

```bash
# 1. Clone / unzip the project, then move into it
cd task-management-app

# 2. Install backend dependencies
cd server
npm install
cp .env.example .env
# edit .env if needed (e.g. your own MONGO_URI / JWT_SECRET)

# 3. Install frontend dependencies
cd ../client
npm install
cp .env.example .env
# edit .env only if your backend runs on a different host/port
```

---

## 9. Run Commands

Open two terminals — one for the backend, one for the frontend.

**Terminal 1 — Backend**
```bash
cd task-management-app/server
npm run dev      # starts with nodemon on http://localhost:5000
# or: npm start   # plain node, no auto-reload
```

**Terminal 2 — Frontend**
```bash
cd task-management-app/client
npm start         # starts React dev server on http://localhost:3000
```

Then open **http://localhost:3000** in your browser, register a new account, and start creating tasks.

### Production build (frontend)

```bash
cd task-management-app/client
npm run build
```
This outputs a static `build/` folder that can be served by any static host or by the Express server (e.g. via `express.static`) if you want a single-deployment setup.

---

## 10. API Overview

All task routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint                | Description                              |
|--------|--------------------------|-------------------------------------------|
| POST   | `/api/auth/register`     | Create a new account                      |
| POST   | `/api/auth/login`        | Log in, receive a JWT                     |
| GET    | `/api/auth/me`           | Get the current logged-in user            |
| GET    | `/api/tasks`             | List the current user's tasks (supports `?search=&status=&priority=&sortBy=&order=`) |
| GET    | `/api/tasks/stats`       | Task statistics for the dashboard         |
| GET    | `/api/tasks/:id`         | Get a single task                         |
| POST   | `/api/tasks`             | Create a task                             |
| PUT    | `/api/tasks/:id`         | Update a task                             |
| DELETE | `/api/tasks/:id`         | Delete a task                             |

---

## 11. Security Notes

- Passwords are hashed with bcrypt before being stored; the hash is never returned by the API.
- JWTs are signed with a server-side secret and expire after `JWT_EXPIRES_IN`.
- Every task query/mutation is filtered by the authenticated user's ID, so tasks are never visible or editable across accounts.
- Input is validated both client-side (inline errors) and server-side (`express-validator` + Mongoose schema constraints) to prevent invalid or malicious data.

---

## 12. Troubleshooting

- **"MongoDB connection error"** — make sure MongoDB is running locally, or that your Atlas `MONGO_URI`, database user, and IP allowlist are correct.
- **Frontend can't reach the API / CORS errors** — confirm `client/.env`'s `REACT_APP_API_URL` matches where the backend is actually running, and that `server/.env`'s `CLIENT_ORIGIN` matches where the frontend is actually running.
- **401 errors right after logging in** — check that `JWT_SECRET` in `server/.env` hasn't changed between issuing and verifying a token (restarting the server with a new secret invalidates old tokens).
