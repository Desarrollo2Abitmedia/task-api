import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllTasks = async (params) => {
  return await prisma.task.findMany({
    where: {
      ...params,
    },
    include: {
      user: {
        select: { email: true },
      },
    },
  });
};

export const getTaskById = async (id) => {
  return await prisma.task.findUnique({
    where: { id: Number(id) },
    include: {
      user: { select: { email: true } },
      comments: {
        select: {
          content: true,
          user: { select: { email: true } },
        },
      },
    },
  });
};

export const createTask = async (data) => {
  return await prisma.task.create({ data });
};

export const updateTask = async (id, data) => {
  return await prisma.task.update({ where: { id: Number(id) }, data });
};

export const deleteTask = async (id) => {
  return await prisma.task.delete({ where: { id: Number(id) } });
};
