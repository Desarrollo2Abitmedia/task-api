import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getAllComments = async (taskId) => {
  return await prisma.comment.findMany({ where: { taskId: Number(taskId) } });
};

export const getCommentById = async (id) => {
  return await prisma.comment.findUnique({ where: { id: Number(id) } });
};

export const createComment = async (data) => {
  return await prisma.comment.create({ data });
};

export const updateComment = async (id, data) => {
  return await prisma.comment.update({ where: { id: Number(id) }, data });
};

export const deleteComment = async (id) => {
  return await prisma.comment.delete({ where: { id: Number(id) } });
};
