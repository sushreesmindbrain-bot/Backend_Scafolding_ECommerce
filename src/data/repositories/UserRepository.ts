import prisma from "../../prisma-client";
import { User, Prisma } from "@prisma/client";

export const createUser = async (
  data: any,
): Promise<User> => {
  return prisma.user.create({ data });
};

export const getUserById = async (id: number): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const getUserByPhone = async (
  phone: string,
): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { phone },
  });
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const listAllUsers = async (): Promise<User[]> => {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
};

export const updateUser = async (
  id: number,
  data: Prisma.UserUpdateInput,
): Promise<User> => {
  return prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteUser = async (
  id: number,
): Promise<User> => {
  return prisma.user.delete({
    where: { id },
  });
};
