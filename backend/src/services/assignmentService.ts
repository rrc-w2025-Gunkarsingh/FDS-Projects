import { prisma } from "../lib/prisma";

export const assignmentService = {
  getAllAssignments: async (userId: string) => {
    return await prisma.assignment.findMany({
      where: { userId },
      orderBy: {
        dueDate: "asc",
      },
    });
  },

  getAssignmentById: async (id: number, userId: string) => {
    return await prisma.assignment.findUnique({
      where: { id, userId },
    });
  },

  createAssignment: async (data: {
    title: string;
    course: string;
    dueDate: Date;
    completed?: boolean;
    userId: string;
  }) => {
    return await prisma.assignment.create({
      data,
    });
  },

  updateAssignment: async (
    id: number,
    userId: string,
    data: {
      title?: string;
      course?: string;
      dueDate?: Date;
      completed?: boolean;
    }
  ) => {
    return await prisma.assignment.update({
      where: { id, userId },
      data,
    });
  },

  deleteAssignment: async (id: number, userId: string) => {
    return await prisma.assignment.delete({
      where: { id, userId },
    });
  },
};