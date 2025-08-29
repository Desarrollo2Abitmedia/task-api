import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const create = (task) =>
  prisma.task.create({
    data: task,
  });

export const updateByIdAndUserId = async (id, userId, data) =>
  await prisma.task.update({
    where: { id: Number(id), userId: Number(userId) },
    data,
  });

export const getAll = async (title) => {
  const where = {};
  if (title) {
    where.title = {
      contains: title,
    };
  }
  return await prisma.task.findMany({ where });
};

export const getById = async (id) => {
  return await prisma.task.findUnique({
    where: { id: Number(id) },
    include: {
      user: {
        select: { email: true },
      },
      comments: {
        select: {
          id: true,
          content: true,
          user: {
            select: { email: true },
          },
        },
      },
    },
  });
};

export const deleteByIdAndUserId = async (id, userId) =>
  await prisma.task.deleteMany({
    where: { id: Number(id), userId: Number(userId) },
  });
