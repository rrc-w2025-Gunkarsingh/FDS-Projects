import type { Assignment } from "../types/assignment";
import { assignmentRepository } from "../repositories/assignmentRepository";

export const assignmentService = {
  getAllAssignments: async (token: string) => {
    return await assignmentRepository.getAllAssignments(token);
  },

  getAssignmentById: async (id: number, token: string) => {
    return await assignmentRepository.getAssignmentById(id, token);
  },

  addAssignment: async (
    title: string,
    course: string,
    dueDate: string,
    token: string
  ) => {
    if (!title.trim() || !course.trim() || !dueDate) {
      throw new Error("All assignment fields are required");
    }

    return await assignmentRepository.addAssignment({
      title: title.trim(),
      course: course.trim(),
      dueDate: new Date(`${dueDate}T12:00:00`).toISOString(),
      completed: false,
    }, token);
  },

  updateAssignment: async (
    id: number,
    changes: Partial<Omit<Assignment, "id">>,
    token: string
  ) => {
    if (changes.title !== undefined && !changes.title.trim()) {
      throw new Error("Assignment title cannot be empty");
    }

    if (changes.course !== undefined && !changes.course.trim()) {
      throw new Error("Course cannot be empty");
    }

    return await assignmentRepository.updateAssignment(id, changes, token);
  },

  toggleAssignment: async (
    id: number,
    completed: boolean,
    token: string
  ) => {
    return await assignmentRepository.updateAssignment(
      id,
      { completed },
      token
    );
  },

  deleteAssignment: async (id: number, token: string) => {
    await assignmentRepository.deleteAssignment(id, token);
  },
};