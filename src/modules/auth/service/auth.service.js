import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const registerUser = async (userData) => {
  try {
    const user = await prisma.user.create({
      data: userData,
    });
    return user;
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
};

export const loginUser = async (email, password) => {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    if (!user) throw new Error("User not found");
    if (user.password !== password) throw new Error("Invalid password");
    return user;
  } catch (error) {
    console.error("Error logging in user:", error);
    throw error;
  }
};
