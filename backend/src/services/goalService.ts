import { prisma } from "../lib/prisma";

type GoalData = {
  category: string;
  title: string;
  completed: boolean;
};

export const goalService = {
  async getAll(userId: number) {
    return prisma.goal.findMany({
      where: { userId },
      orderBy: { id: "asc" },
    });
  },

  async getById(id: number, userId: number) {
    return prisma.goal.findFirst({
      where: { id, userId },
    });
  },

  async create(userId: number, data: GoalData) {
    return prisma.goal.create({
      data: {
        category: data.category,
        title: data.title,
        completed: data.completed,
        userId,
      },
    });
  },

  async update(
    id: number,
    userId: number,
    data: Partial<GoalData>
  ) {
    return prisma.goal.update({
      where: { id, userId },
      data,
    });
  },

  async remove(id: number, userId: number) {
    return prisma.goal.delete({
      where: { id, userId },
    });
  },
};