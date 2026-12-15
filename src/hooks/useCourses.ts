
import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { Course } from "../types/course";
import { courseService } from "../services/courseService";

export function useCourses() {
  const { getToken, isSignedIn, isLoaded, userId } = useAuth();

  const [courses, setCourses] = useState<Course[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Retrieve the authenticated session token
  const requireToken = useCallback(async () => {
    const token = await getToken();

    if (!token) {
      throw new Error("Please sign in to manage courses");
    }

    return token;
  }, [getToken]);

  // Load courses from the backend
  const loadCourses = useCallback(async () => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      setCourses([]);
      setError("");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = await requireToken();
      const data = await courseService.getAllCourses(token);

      setCourses(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load courses"
      );
    } finally {
      setLoading(false);
    }
  }, [isLoaded, isSignedIn, requireToken]);

  // Reload courses when authentication changes
  useEffect(() => {
    setCourses([]);
    void loadCourses();
  }, [loadCourses, userId]);

  // Add a course
  const addCourse = async (code: string, name: string) => {
    try {
      setError("");

      const token = await requireToken();

      await courseService.addCourse(code, name, token);
      await loadCourses();

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not add course"
      );
      return false;
    }
  };

  // Remove a course
  const removeCourse = async (id: number) => {
    try {
      setError("");

      const token = await requireToken();

      await courseService.deleteCourse(id, token);
      await loadCourses();

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete course"
      );
      return false;
    }
  };

  // Update a course
  const updateCourse = async (
    id: number,
    code: string,
    name: string
  ) => {
    try {
      setError("");

      const token = await requireToken();

      await courseService.updateCourse(id, code, name, token);
      await loadCourses();

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update course"
      );
      return false;
    }
  };

  // Return values that components can use
  return {
    courses,
    error,
    loading,
    loadCourses,
    addCourse,
    removeCourse,
    updateCourse,
    isSignedIn,
    isLoaded,
  };
}
