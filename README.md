# Study Planner

Study Planner is a full-stack web application that helps
students organize their courses, assignments, and academic
goals.

## Technologies

- React
- TypeScript
- Vite
- Node.js
- Express
- Prisma ORM
- SQLite
- Clerk Authentication

## Features

- Course management
- Assignment management
- User registration and login
- Secure session-based authentication
- Personalized course records
- Guest access to public pages
- Database persistence
- Backend request validation

## Local Setup

### 1. Prerequisites

- Node.js and npm
- Git
- A Clerk account and application

### 2. Install Dependencies

From the root project directory:

```bash
npm install
```

Install the backend dependencies:

```bash
cd backend
npm install
```

### 3. Frontend Environment Variables

Create a `.env` file in the root project directory.

```env
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key
```

### 4. Backend Environment Variables

Create a `.env` file inside the backend directory.

```env
DATABASE_URL="file:./dev.db"
CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

The Clerk keys can be obtained from the Clerk Dashboard.
Both the frontend and backend must use the same Clerk
application.

Environment files and secret keys must not be committed
to GitHub.

### 5. Database Setup

From the backend directory, run:

```bash
npx prisma migrate dev
npx prisma generate
```

These commands apply the database migrations and generate
the Prisma client.

### 6. Start the Backend

From the backend directory:

```bash
npm run dev
```

The backend runs at:

http://localhost:5000

### 7. Start the Frontend

Open a separate terminal in the root project directory:

```bash
npm run dev
```

The frontend runs at:

http://localhost:5173

## Authentication

Clerk provides user registration, login, logout, and
session management.

The frontend sends a session token with authenticated
course API requests. The backend verifies the token
using Clerk middleware.

Authenticated Clerk users are associated with application
users stored in the SQLite database.

## Course Management

Authenticated users can:

- Add courses
- View their personal courses
- Update their courses
- Delete their courses

Course queries are restricted to the authenticated user's
application user ID.

Different users can register the same course code without
sharing or accessing each other's course records.

Guests can access public pages but must sign in to manage
personal courses.

## Course API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/courses | Get personal courses |
| GET | /api/courses/:id | Get a specific course |
| POST | /api/courses | Create a course |
| PUT | /api/courses/:id | Update a course |
| DELETE | /api/courses/:id | Delete a course |

All course endpoints require authentication.

## Database Migrations

Prisma migrations are used to manage database schema
changes and maintain migration history.

Sprint 5 introduces application users, Clerk user IDs,
and course ownership relationships.

Existing courses without an assigned owner are preserved
but are not displayed in authenticated users' course lists.

## Security

- Clerk session token verification
- User-specific database queries
- Protected course API endpoints
- Backend input validation
- Environment-based secret management
- User ownership checks for course updates and deletions## Sprint 5 Contributions

### Gunkar Singh

- Installed Clerk authentication packages.
- Worked on user registration, login and logout.
- Added user ownership to assignments.
- Created the Prisma database migration.
- Protected assignment API endpoints.
- Added session tokens to assignment API requests.
- Implemented personal assignments.
- Tested frontend and backend builds.
- Added local setup documentation.