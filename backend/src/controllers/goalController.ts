import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import { prisma } from "../lib/prisma";
import { goalService } from "../services/goalService";

async function getCurrentUser(req: Request, res: Response) {
  const { userId: clerkId } = getAuth(req);

  if (!clerkId) {
    res.status(401).json({ error: "Unauthorized" });
    return null;
  }

  return prisma.user.upsert({
    where: { clerkId },
    update: {},
    create: { clerkId },
  });
}

export const goalController = {
  async getAll(req: Request, res: Response) {
    const user = await getCurrentUser(req, res);
    if (!user) return;

    const goals = await goalService.getAll(user.id);
    res.json(goals);
  },

  async getById(req: Request, res: Response) {
    const user = await getCurrentUser(req, res);
    if (!user) return;

    const { id } = res.locals.validated.params;
    const goal = await goalService.getById(id, user.id);

    if (!goal) {
      res.status(404).json({ error: "Goal not found" });
      return;
    }

    res.json(goal);
  },

  async create(req: Request, res: Response) {
    const user = await getCurrentUser(req, res);
    if (!user) return;

    const goal = await goalService.create(
      user.id,
      res.locals.validated.body
    );

    res.status(201).json(goal);
  },

  async update(req: Request, res: Response) {
    const user = await getCurrentUser(req, res);
    if (!user) return;

    const { id } = res.locals.validated.params;

    const existingGoal = await goalService.getById(
      id,
      user.id
    );

    if (!existingGoal) {
      res.status(404).json({ error: "Goal not found" });
      return;
    }

    const goal = await goalService.update(
      id,
      user.id,
      res.locals.validated.body
    );

    res.json(goal);
  },

  async remove(req: Request, res: Response) {
    const user = await getCurrentUser(req, res);
    if (!user) return;

    const { id } = res.locals.validated.params;

    const existingGoal = await goalService.getById(
      id,
      user.id
    );

    if (!existingGoal) {
      res.status(404).json({ error: "Goal not found" });
      return;
    }

    await goalService.remove(id, user.id);
    res.status(204).send();
  },
};