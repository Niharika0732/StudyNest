# StudyNest — Student Productivity Workspace

A full-stack MERN application for students to organise assignments, tasks and study notes.

## Features
- JWT-based registration and login
- Private tasks and notes for each user
- Create, edit, complete and delete tasks
- Task priority, due date and status
- Search and filter tasks
- Create, edit, search and delete study notes
- Dashboard summary cards
- Responsive React interface
- Express REST API, MongoDB/Mongoose data models and input validation

## Tech stack
- MongoDB + Mongoose
- Express.js + Node.js
- React + Vite
- JWT + bcryptjs

## Project structure
```
StudyNest/
  client/                 React frontend
  server/
    src/
      config/             MongoDB connection
      middleware/         Authentication and error handling
      models/             User, Task and Note schemas
      routes/             Auth, task and note APIs
      utils/              Async wrapper
    server.js
  render.yaml
  .gitignore
```

## Run locally

### Requirements
- Node.js 18 or newer
- A MongoDB database. Use MongoDB Atlas (free tier) or a local MongoDB server.

### 1. Configure the backend
```bash
cd server
cp .env.example .env
```
Set `MONGODB_URI` to your MongoDB connection string and set a long random `JWT_SECRET`.

### 2. Install and start the backend
```bash
npm install
npm run dev
```
The API runs at `http://localhost:5000`.

### 3. Install and start the frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Environment variables

### `server/.env`
| Variable | Purpose |
|---|---|
| `PORT` | API port; defaults to 5000 |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `CLIENT_URL` | Frontend origin for CORS |

### `client/.env`
Set `VITE_API_URL` only if the API is not at `http://localhost:5000/api`.

## API overview
All routes are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create account |
| POST | `/auth/login` | Public | Sign in |
| GET | `/auth/me` | Protected | Current user |
| GET/POST | `/tasks` | Protected | List/create tasks |
| GET/PUT/DELETE | `/tasks/:id` | Protected | Read/update/delete task |
| PATCH | `/tasks/:id/toggle` | Protected | Toggle completion |
| GET/POST | `/notes` | Protected | List/create notes |
| GET/PUT/DELETE | `/notes/:id` | Protected | Read/update/delete note |
| GET | `/health` | Public | Health check |

Protected requests require:
`Authorization: Bearer <token>`

## Deploy

### Backend on Render
1. Push this project to a GitHub repository.
2. Create a free MongoDB Atlas cluster and database user; allow network access from Render (for a student demo, Atlas may be configured to allow `0.0.0.0/0`; use a strong password).
3. In Render, create a **Web Service** from the repository.
4. Set **Root Directory** to `server`, **Build Command** to `npm install`, and **Start Command** to `npm start`.
5. Add `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` and `NODE_ENV=production`.
6. Deploy and copy the Render service URL.

### Frontend on Vercel
1. Import the same GitHub repository into Vercel.
2. Set **Root Directory** to `client`.
3. Set `VITE_API_URL` to `https://YOUR-RENDER-SERVICE.onrender.com/api`.
4. Deploy. Add the Vercel URL to the Render `CLIENT_URL` environment variable and redeploy the backend.

### Final submission
- Add both deployed URLs below.
- Confirm the deployed app can register, log in, create tasks and create notes.
- Replace the placeholders in this README.

**Live Deployment:** `ADD_FRONTEND_URL_HERE`  
**Backend API:** `ADD_RENDER_API_URL_HERE`

## GitHub commit requirement (50 meaningful commits)
The assignment asks for at least 50 meaningful commits. Do not create fake or empty commits. Commit real, reviewable increments as you complete and test them: project scaffold, server configuration, each model, each route, auth UI, task CRUD, notes CRUD, validation, responsive states, testing, documentation and deployment fixes. A suggested commit-by-commit checklist is included in `docs/COMMIT_PLAN.md`.

## Important
This repository is a project starter implementation. You must add your own MongoDB connection string, GitHub account, and hosting credentials. Never commit `.env` files, passwords or JWT secrets.
