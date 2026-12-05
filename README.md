# TaskFlow

A full-stack task management SaaS built with React, Vite, Tailwind CSS, Express, PostgreSQL and Prisma.

## Features
- Registration/login with bcrypt password hashing and HTTP-only JWT cookies.
- User-scoped task and category CRUD with ownership checks.
- Dashboard totals, completion percentage, overdue count and recent tasks.
- Search by title; filter by status, priority and category; sort by creation/due date/priority.
- Due dates, descriptions, priority levels and custom color-coded categories.
- Responsive layout, mobile navigation and light/dark theme.
- Zod validation, centralized errors, Helmet, CORS allow-list and auth rate limiting.
- Railway production mode serves the built React application and API from one service.

## Structure
```
frontend/src/components  reusable UI
frontend/src/pages       dashboard, tasks, categories, auth
frontend/src/services    Axios API client
backend/src/controllers  request handlers
backend/src/routes       REST endpoints
backend/src/middleware   authentication and error handling
backend/src/config       Prisma client
backend/prisma           schema and SQL migrations
```

## Local setup
Requirements: Node.js 20.19+ (or 22.12+), npm 10+, PostgreSQL 14+.

1. Install dependencies: `npm install`.
2. Create `backend/.env` from `backend/.env.example`. Set `DATABASE_URL` and a random `JWT_SECRET` of at least 32 characters. Use `CLIENT_URL=http://localhost:5173` and `COOKIE_SECURE=false` locally.
3. Generate Prisma Client and apply the migration:
   ```bash
   npm run db:generate --workspace backend
   npm run db:deploy --workspace backend
   ```
4. Start both applications with `npm run dev`.

Frontend: http://localhost:5173. API health: http://localhost:5000/api/health.

## Environment variables
| Variable | Description |
| --- | --- |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Random secret, minimum 32 characters |
| JWT_EXPIRES_IN | JWT lifetime (default 7d) |
| NODE_ENV | development or production |
| PORT | HTTP port; Railway injects this |
| CLIENT_URL | Comma-separated allowed browser origins |
| COOKIE_SECURE | true for HTTPS production |
| VITE_API_URL | Optional browser API base; defaults to same-origin /api |

Never commit real secrets or environment files.

## Railway deployment
1. Create a Railway project and add a PostgreSQL service.
2. Add a service from this GitHub repository; leave its root directory at the repository root.
3. Set application variables: `DATABASE_URL` referencing the PostgreSQL service's variable, `JWT_SECRET` (strong random secret), `JWT_EXPIRES_IN=7d`, `NODE_ENV=production`, `COOKIE_SECURE=true`. Set `CLIENT_URL` to the public app origin if you later use a separate frontend origin; same-origin is the default.
4. Build command: `npm install && npm run db:generate --workspace backend && npm run build`.
5. Start command: `npm run db:deploy --workspace backend && npm start`.
6. Generate a public domain for the app service. Register a user and create a task. Check `/api/health`.

The Express service serves `frontend/dist` in production and listens on Railway's `PORT`. The frontend uses relative `/api`, so database credentials are never sent to the browser. Migrations run before the app starts. For larger deployments, use a Railway pre-deploy migration command if available. Back up the database and review logs/alerts.

## REST API
All private endpoints require the HTTP-only `taskflow_token` cookie (or an Authorization Bearer token).
| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Current user |
| GET | /api/dashboard | Dashboard stats |
| GET / POST | /api/tasks | List/create tasks |
| GET / PUT / DELETE | /api/tasks/:id | Read/update/delete task |
| PATCH | /api/tasks/:id/status | Change status |
| GET / POST | /api/categories | List/create categories |
| PUT / DELETE | /api/categories/:id | Update/delete category |

Task query params: `q`, `status`, `priority`, `categoryId` (use `none` for uncategorized), `sort` (`createdAt`, `dueDate`, `priority`), `order` (`asc`, `desc`).

## Verification status
The GitHub Actions workflow provisions PostgreSQL 16 and successfully runs dependency installation, Prisma Client generation, Prisma schema validation, the committed database migration, seven automated tests, and the Vite production build. The API integration test covers registration, login/logout, task creation/update/status/deletion, category management, dashboard statistics, and cross-user task isolation. Latest successful run: https://github.com/sanjay-749/TaskFlow/actions/runs/47508311004.

The CI install currently reports **6 npm audit advisories (2 moderate, 4 high)**. Review `npm audit` and remediate applicable advisories before a public production launch. Railway deployment and manual browser/device QA have not yet been performed; follow the Railway guide above and verify your deployed environment before inviting users.

## License
MIT
