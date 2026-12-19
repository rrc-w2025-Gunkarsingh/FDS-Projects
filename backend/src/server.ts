import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";

import courseRoutes from "./routes/courseRoutes.js";
import assignmentRoutes from "./routes/assignmentRoutes";
import goalRoutes from "./routes/goalRoutes";

const app = express();
const PORT = 5000;

// Allow requests from React frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

// Clerk authentication middleware
app.use(
  clerkMiddleware({
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
    secretKey: process.env.CLERK_SECRET_KEY,
    authorizedParties: ["http://localhost:5173"],
    debug: false,
  })
);

// Test backend connection
app.get("/api/health", (_req, res) => {
  res.json({
    message: "Study Planner backend is running!",
  });
});

// API routes
app.use("/api/courses", courseRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/goals", goalRoutes);

// Start backend server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});