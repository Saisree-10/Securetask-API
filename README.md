# Scalable REST API — Backend Intern Assignment

Full-stack project with:
- **Backend**: Node.js + Express, JWT auth, bcrypt password hashing, role-based access (`user` / `admin`), CRUD for `Tasks`, input validation (Zod), API versioning (`/api/v1`), centralized error handling, Swagger docs, SQLite (zero-setup; swap for Postgres easily).
- **Frontend**: React + Vite. Register / Login / Dashboard / CRUD UI.

## Project Structure

```
assignment/
├── backend/    # Express API (port 4000)
└── frontend/   # React UI (port 5173)
```

## How to Run

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # edit JWT_SECRET if you want
npm run dev
```

API runs at **http://localhost:4000**
Swagger docs at **http://localhost:4000/api/docs**

A SQLite file `data.db` is auto-created. A default admin is seeded:
- email: `admin@example.com`
- password: `Admin@123`

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

## API Endpoints (v1)

| Method | Path                       | Auth        | Description                  |
|--------|----------------------------|-------------|------------------------------|
| POST   | `/api/v1/auth/register`    | public      | Register user                |
| POST   | `/api/v1/auth/login`       | public      | Login → JWT                  |
| GET    | `/api/v1/auth/me`          | user        | Current profile              |
| GET    | `/api/v1/tasks`            | user        | List own tasks               |
| POST   | `/api/v1/tasks`            | user        | Create task                  |
| GET    | `/api/v1/tasks/:id`        | user        | Get a task                   |
| PUT    | `/api/v1/tasks/:id`        | user        | Update task                  |
| DELETE | `/api/v1/tasks/:id`        | user        | Delete task                  |
| GET    | `/api/v1/admin/users`      | admin       | List all users               |
| DELETE | `/api/v1/admin/users/:id`  | admin       | Delete a user                |

## Security Practices
- Passwords hashed with **bcrypt** (10 rounds)
- **JWT** (HS256), 1-day expiry, `Authorization: Bearer <token>` header
- **Zod** input validation on every write endpoint
- **helmet** + **cors** + **express-rate-limit** on auth routes
- Roles stored on the user row and verified server-side; never trust client claims
- Centralized error middleware (no stack traces leaked in prod)

## Scalability Note
The project is split into `routes/`, `controllers/`, `models/`, `middleware/` so new modules drop in without touching existing code. For production scale:
- Swap SQLite → **Postgres** (only `config/db.js` changes; Sequelize abstracts the dialect).
- Put the API behind a load balancer; JWTs are stateless so horizontal scaling is trivial.
- Add **Redis** for response caching of `GET /tasks` and for rate-limit storage shared across instances.
- Containerize each service with **Docker**; deploy as independent microservices (auth-service, task-service) once load justifies the split.
- Add structured logging (**pino**) shipped to a central aggregator (ELK / Loki).

## Tech Choices
- Express 4, Sequelize 6, sqlite3, bcryptjs, jsonwebtoken, zod, swagger-ui-express, helmet, cors, express-rate-limit, morgan.
