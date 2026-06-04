# 🚀 FlowForge — Enterprise Project Management Platform

> A collaborative, real-time project management platform inspired by **Trello, Asana, Jira, and Monday.com**.  
> Built with the **MERN stack** for the **CodeAlpha Full Stack Development Internship**.

![Stack](https://img.shields.io/badge/Stack-MERN-00d8ff?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)
![Realtime](https://img.shields.io/badge/Realtime-Socket.io-black?style=for-the-badge)

---

## ✨ Features

### Core (Internship Requirements)
- ✅ Group projects & team workspaces
- ✅ Task creation, assignment & reassignment
- ✅ Threaded comments with @mentions
- ✅ JWT auth + refresh tokens + role-based access (Admin / Manager / Member)
- ✅ Kanban project boards (Todo · In Progress · Review · Completed)
- ✅ Task cards with priority, deadline, attachments
- ✅ Full CRUD for Users, Projects, Tasks, Comments

### Bonus
- ⚡ Real-time notifications via **Socket.io**
- ⚡ Live task updates, status changes, presence
- 📊 Analytics dashboards (Recharts)
- 🌙 Dark mode + glassmorphism UI
- 🔐 Helmet, CORS, rate limiting, mongo-sanitize, XSS protection
- 📅 Calendar view, activity timeline, deadline reminders

---

## 🏗️ Architecture

```
┌──────────────┐   HTTPS/WS    ┌──────────────┐    Mongoose    ┌──────────────┐
│  React (Vite)│ ────────────▶ │ Express API  │ ─────────────▶ │ MongoDB Atlas│
│  Redux + RTK │ ◀──Socket.io─ │ Socket.io    │                └──────────────┘
└──────────────┘               └──────────────┘
```

### Backend (MVC + Service/Repository)
```
server/
├── src/
│   ├── config/        # db, env, logger
│   ├── controllers/   # request handlers
│   ├── middleware/    # auth, error, rateLimit
│   ├── models/        # Mongoose schemas
│   ├── routes/        # Express routers
│   ├── validators/    # Joi/Zod schemas
│   ├── services/      # business logic
│   ├── socket/        # Socket.io handlers
│   ├── utils/         # jwt, mailer, helpers
│   └── constants/
├── app.js
└── server.js
```

### Frontend
```
client/
└── src/
    ├── components/    # UI building blocks
    ├── pages/         # routed pages
    ├── layouts/       # shells (auth, dashboard)
    ├── store/slices/  # Redux Toolkit slices
    ├── services/      # axios + socket client
    └── hooks/
```

---

## 🗄️ Database Schema

| Collection      | Key Fields                                                                |
| --------------- | ------------------------------------------------------------------------- |
| `users`         | name, email, password (hashed), role, avatar, refreshToken                |
| `projects`      | title, description, owner, members[], priority, status, deadline, archived|
| `tasks`         | title, description, projectId, assignedTo, status, priority, dueDate, attachments[], order |
| `comments`      | taskId, userId, content, mentions[], parentId                             |
| `notifications` | userId, type, message, link, isRead                                       |

---

## 🛣️ API Routes

| Method | Endpoint                       | Description                  |
| ------ | ------------------------------ | ---------------------------- |
| POST   | `/api/auth/register`           | Register                     |
| POST   | `/api/auth/login`              | Login (returns tokens)       |
| POST   | `/api/auth/refresh`            | Refresh access token         |
| POST   | `/api/auth/logout`             | Logout                       |
| POST   | `/api/auth/forgot-password`    | Send reset email             |
| POST   | `/api/auth/reset-password`     | Reset password               |
| GET    | `/api/projects`                | List my projects             |
| POST   | `/api/projects`                | Create project               |
| GET    | `/api/projects/:id`            | Project details              |
| PUT    | `/api/projects/:id`            | Update                       |
| DELETE | `/api/projects/:id`            | Delete                       |
| POST   | `/api/projects/:id/members`    | Add member                   |
| GET    | `/api/tasks?projectId=`        | List tasks                   |
| POST   | `/api/tasks`                   | Create task                  |
| PUT    | `/api/tasks/:id`               | Update / move / reassign     |
| DELETE | `/api/tasks/:id`               | Delete                       |
| GET    | `/api/comments/:taskId`        | List comments                |
| POST   | `/api/comments`                | Add comment                  |
| GET    | `/api/notifications`           | My notifications             |
| PUT    | `/api/notifications/read`      | Mark all read                |

---

## ⚙️ Local Setup

### Prerequisites
- Node.js ≥ 18
- MongoDB Atlas account (or local MongoDB)
- npm / pnpm / yarn

### 1. Clone
```bash
git clone <your-repo-url> flowforge
cd flowforge
```

### 2. Backend
```bash
cd server
npm install
cp .env.example .env   # fill in MONGO_URI, JWT secrets, etc.
npm run seed           # optional: seed demo users + projects
npm run dev            # http://localhost:5000
```

### 3. Frontend
```bash
cd ../client
npm install
cp .env.example .env   # set VITE_API_URL=http://localhost:5000
npm run dev            # http://localhost:5173
```

### 4. Demo Credentials (after seeding)
| Role    | Email                | Password   |
| ------- | -------------------- | ---------- |
| Admin   | admin@flowforge.io   | Admin@123  |
| Manager | manager@flowforge.io | Manager@123|
| Member  | member@flowforge.io  | Member@123 |

---

## 🔐 Environment Variables

### `server/.env`
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/flowforge
JWT_ACCESS_SECRET=replace-me
JWT_REFRESH_SECRET=replace-me-too
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
SMTP_HOST=
SMTP_USER=
SMTP_PASS=
```

### `client/.env`
```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

---

## 🚢 Deployment

### Backend → Render
1. Push repo to GitHub.
2. New → Web Service → pick `server/`.
3. Build: `npm install` · Start: `node src/server.js`
4. Add env vars from `.env.example`.

### Frontend → Vercel
1. New Project → import repo → root `client/`.
2. Framework: **Vite** · Output: `dist`.
3. Set `VITE_API_URL` to your Render URL.

### Database → MongoDB Atlas
- Free M0 cluster → Network Access: `0.0.0.0/0` → copy connection string into `MONGO_URI`.

---

## 🎨 Design System

- **Palette:** Aurora — deep indigo (`#0b0b1f`) with electric violet (`#7c5cff`) and aqua (`#22d3ee`) accents.
- **Type:** `Space Grotesk` (display) + `Inter` (body) + `JetBrains Mono` (code/IDs).
- **Surfaces:** layered glassmorphism (`backdrop-blur` + 1px hairline borders).
- **Motion:** Framer Motion spring transitions on cards & drawers.
- Dark-first; light mode via `class="dark"` toggle.

---

## 🧪 Scripts

| Location | Script           | Purpose                  |
| -------- | ---------------- | ------------------------ |
| server   | `npm run dev`    | nodemon API + sockets    |
| server   | `npm run seed`   | Insert demo data         |
| server   | `npm start`      | Production               |
| client   | `npm run dev`    | Vite dev server          |
| client   | `npm run build`  | Production bundle        |

---

## 🗂️ Postman Collection
See `docs/postman_collection.json` — import into Postman to try every endpoint.

---

## 📸 Screens (build & capture)
- Landing · Login/Register · Dashboard · Kanban Board · Task Drawer · Calendar · Analytics · Admin

---

## 🧠 Interview Prep

**Q. Why refresh tokens?** Short-lived access tokens limit blast radius if stolen; refresh tokens rotate via httpOnly cookies.  
**Q. How is realtime done?** Socket.io rooms keyed by `project:<id>` and `user:<id>`; controllers emit after DB writes.  
**Q. RBAC strategy?** `role` on user + per-project `members[].role`; middleware `authorize(...roles)` + `projectAccess()` guards.  
**Q. How do you prevent N+1?** Mongoose `.populate()` with `select`, plus aggregation pipelines for analytics.  
**Q. Optimistic UI?** Redux Toolkit `createAsyncThunk` with optimistic reducers; socket events reconcile.

---

## 📝 LinkedIn / Resume Blurb

> **FlowForge — Real-time Project Management Platform (MERN, Socket.io)**  
> Built a production-grade collaboration tool with JWT + refresh-token auth, role-based access, drag-and-drop Kanban boards, threaded comments with @mentions, real-time notifications via Socket.io, and analytics dashboards. Hardened with Helmet, rate limiting, mongo-sanitize, and XSS protection. Deployed on Vercel + Render with MongoDB Atlas.

---

## 📄 License
MIT © 2026 — Built for the CodeAlpha Internship.
