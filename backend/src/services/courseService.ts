
import { prisma } from "../lib/prisma.js";

// Find or create the authenticated application user
const getOrCreateUser = async (clerkId: string) => {
  return prisma.user.upsert({
    where: { clerkId },
    update: {},
    create: { clerkId },
  });
};

// Get all courses belonging to the authenticated user
export const getAllCourses = async (clerkId: string) => {
  const user = await getOrCreateUser(clerkId);

  return prisma.course.findMany({
    where: {
      userId: user.id,
    },
  });
};

// Get a course by ID and owner
export const getCourseById = async (
  id: number,
  clerkId: string
) => {
  const user = await getOrCreateUser(clerkId);

  return prisma.course.findUnique({
    where: {
      id,
      userId: user.id,
    },
  });
};

// Add a course for the authenticated user
export const addCourse = async (
  code: string,
  name: string,
  clerkId: string
) => {
  const user = await getOrCreateUser(clerkId);

  return prisma.course.create({
    data: {
      code: code.trim(),
      name: name.trim(),
      userId: user.id,
    },
  });
};

// Update a course belonging to the authenticated user
export const updateCourse = async (
  id: number,
  code: string,
  name: string,
  clerkId: string
) => {
  const user = await getOrCreateUser(clerkId);

  return prisma.course.update({
    where: {
      id,
      userId: user.id,
    },
    data: {
      code: code.trim(),
      name: name.trim(),
    },
  });
};

// Delete a course belonging to the authenticated user
export const deleteCourse = async (
  id: number,
  clerkId: string
) => {
  const user = await getOrCreateUser(clerkId);

  return prisma.course.delete({
    where: {
      id,
      userId: user.id,
    },
  });
};
