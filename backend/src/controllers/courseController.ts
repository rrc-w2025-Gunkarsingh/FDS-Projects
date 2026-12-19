
import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import * as courseService from "../services/courseService.js";

// Get all courses belonging to the authenticated user
export const getAllCourses = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const courses = await courseService.getAllCourses(userId);
    res.json(courses);
  } catch (error) {
    console.error("Error loading courses:", error);
    res.status(500).json({ error: "Could not load courses" });
  }
};

// Get one course belonging to the authenticated user
export const getCourseById = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const id = Number(req.params.id);
    const course = await courseService.getCourseById(id, userId);

    if (!course) {
      res.status(404).json({ error: "Course not found" });
      return;
    }

    res.json(course);
  } catch {
    res.status(500).json({ error: "Could not load course" });
  }
};

// Add a course for the authenticated user
export const addCourse = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const { code, name } = req.body;
    const course = await courseService.addCourse(code, name, userId);

    res.status(201).json(course);
  } catch (error: unknown) {
    if (
      error !== null &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      res.status(409).json({
        error: "A course with this code already exists",
      });
      return;
    }

    res.status(500).json({ error: "Could not add course" });
  }
};

// Update a course belonging to the authenticated user
export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const id = Number(req.params.id);
    const { code, name } = req.body;

    const course = await courseService.updateCourse(
      id,
      code,
      name,
      userId
    );

    res.json(course);
  } catch (error: unknown) {
    if (
      error !== null &&
      typeof error === "object" &&
      "code" in error
    ) {
      if (error.code === "P2025") {
        res.status(404).json({
          error: "Course not found",
        });
        return;
      }

      if (error.code === "P2002") {
        res.status(409).json({
          error: "A course with this code already exists",
        });
        return;
      }
    }

    res.status(500).json({ error: "Could not update course" });
  }
};

// Delete a course belonging to the authenticated user
export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const id = Number(req.params.id);

    await courseService.deleteCourse(id, userId);
    res.status(204).send();
  } catch (error: unknown) {
    if (
      error !== null &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2025"
    ) {
      res.status(404).json({
        error: "Course not found",
      });
      return;
    }

    res.status(500).json({
      error: "Could not delete course",
    });
  }
};
