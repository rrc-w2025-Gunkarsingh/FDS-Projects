import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { Assignment } from "../types/assignment";
import { assignmentService } from "../services/assignmentService";

export function useAssignments() {
  const { getToken, isLoaded, isSignedIn, sessionId } = useAuth();

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const requireToken = useCallback(async () => {
    const token = await getToken();

    if (!token) {
      throw new Error("Please sign in first");
    }

    return token;
  }, [getToken]);

  const loadAssignments = useCallback(async () => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      setAssignments([]);
      setError("");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = await requireToken();
      const data = await assignmentService.getAllAssignments(token);

      setAssignments(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load assignments"
      );
    } finally {
      setLoading(false);
    }
  }, [isLoaded, isSignedIn, requireToken]);

  useEffect(() => {
    setAssignments([]);
    void loadAssignments();
  }, [loadAssignments, sessionId]);

  const addAssignment = async (
    title: string,
    course: string,
    dueDate: string
  ): Promise<boolean> => {
    try {
      setError("");

      const token = await requireToken();

      await assignmentService.addAssignment(
        title,
        course,
        dueDate,
        token
      );

      await loadAssignments();
      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not add assignment"
      );
      return false;
    }
  };

  const updateAssignment = async (
    id: number,
    changes: Partial<Omit<Assignment, "id">>
  ): Promise<boolean> => {
    try {
      setError("");

      const token = await requireToken();

      await assignmentService.updateAssignment(id, changes, token);
      await loadAssignments();

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update assignment"
      );
      return false;
    }
  };

  const toggleAssignment = async (
    id: number,
    completed: boolean
  ): Promise<boolean> => {
    try {
      setError("");

      const token = await requireToken();

      await assignmentService.toggleAssignment(id, completed, token);
      await loadAssignments();

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not update status"
      );
      return false;
    }
  };

  const removeAssignment = async (id: number): Promise<boolean> => {
    try {
      setError("");

      const token = await requireToken();

      await assignmentService.deleteAssignment(id, token);
      await loadAssignments();

      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete assignment"
      );
      return false;
    }
  };

  return {
    assignments: isSignedIn ? assignments : [],
    loading,
    error,
    loadAssignments,
    addAssignment,
    updateAssignment,
    toggleAssignment,
    removeAssignment,
  };
}