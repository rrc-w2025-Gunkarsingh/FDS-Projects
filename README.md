# Study Planner

Study Planner is a full-stack web application that helps students manage their courses, assignments, and study goals. Users can create an account and manage their personal assignments.

## Technologies Used

- React
- TypeScript
- Vite
- Express
- Prisma
- SQLite
- Clerk
- Node.js

## Local Setup

### 1. Install Dependencies

Run the following command in the project root:

```bash
npm install
```

### 2. Frontend Environment Variables

Create a `.env.local` file in the project root.

Add the following variable:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key
```

### 3. Backend Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
DATABASE_URL="file:./dev.db"
CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

The Clerk keys can be found in the Clerk Dashboard. Both the frontend and backend must use the same Clerk application.

Do not commit environment files or secret keys to GitHub.

### 4. Database Setup

Open a terminal and run:

```bash
cd backend
npx prisma migrate deploy
npx prisma generate
```

### 5. Start the Backend

Inside the backend folder, run:

```bash
npx tsx --env-file=.env src/server.ts
```

Backend URL:

http://localhost:5000

### 6. Start the Frontend

Open another terminal in the project root and run:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## Application Features

- View courses and study goals.
- Register for an account.
- Sign in and sign out using Clerk.
- Add, edit and delete personal assignments.
- Mark assignments as completed or pending.
- Save assignments in the SQLite database.
- Protect assignment API routes using authentication.
- Store assignments using the logged-in user's ID.

## Sprint 5 Contributions

### Gunkar Singh

- Installed Clerk frontend and backend packages.
- Added login, registration and logout.
- Configured Clerk middleware.
- Added user ID to the assignment database.
- Created the Prisma database migration.
- Protected assignment API routes.
- Added session tokens to frontend API requests.
- Implemented user-specific assignments.
- Added local setup instructions.
- Tested frontend and backend builds.

## Testing

The frontend and backend builds were completed successfully. Login, logout, adding assignments, editing assignments, marking assignments as completed and saving assignments were tested.