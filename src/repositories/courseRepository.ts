
import type { Course } from "../types/course";

const API_URL = "http://localhost:5000/api/courses";

// Get all courses
const getAllCourses = async (
  token: string
): Promise<Course[]> => {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Could not load courses");
  }

  return response.json();
};

// Get one course
const getCourseById = async (
  id: number,
  token: string
): Promise<Course | undefined> => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return undefined;
  }

  if (!response.ok) {
    throw new Error("Could not load course");
  }

  return response.json();
};

// Add a course
const addCourse = async (
  course: Course,
  token: string
): Promise<Course> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      code: course.code,
      name: course.name,
    }),
  });

  if (!response.ok) {
    throw new Error("Could not add course");
  }

  return response.json();
};

// Update a course
const updateCourse = async (
  id: number,
  updatedCourse: Course,
  token: string
): Promise<Course> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      code: updatedCourse.code,
      name: updatedCourse.name,
    }),
  });

  if (!response.ok) {
    throw new Error("Could not update course");
  }

  return response.json();
};

// Delete a course
const deleteCourse = async (
  id: number,
  token: string
): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Could not delete course");
  }
};

// Export repository methods
export const courseRepository = {
  getAllCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
};
