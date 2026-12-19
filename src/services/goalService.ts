import { goalRepository } from "../repositories/goalRepository";

export const goalService = {
  getGoals(token: string) {
    return goalRepository.getAll(token);
  },

  async addGoal(
    category: string,
    title: string,
    token: string
  ) {
    if (!category.trim()) {
      throw new Error("Goal category is required");
    }

    if (!title.trim()) {
      throw new Error("Goal title is required");
    }

    return goalRepository.create(
      {
        category: category.trim(),
        title: title.trim(),
        completed: false,
      },
      token
    );
  },

  async updateGoal(
    id: number,
    category: string,
    title: string,
    token: string
  ) {
    if (!category.trim() || !title.trim()) {
      throw new Error("Category and title are required");
    }

    return goalRepository.update(
      id,
      {
        category: category.trim(),
        title: title.trim(),
      },
      token
    );
  },

  async toggleComplete(
    id: number,
    completed: boolean,
    token: string
  ) {
    return goalRepository.update(
      id,
      { completed },
      token
    );
  },

  async removeGoal(id: number, token: string) {
    return goalRepository.remove(id, token);
  },
};