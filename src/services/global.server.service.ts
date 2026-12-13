import db from "@/lib/db";
import { serverError } from "@/lib/server-error";

// Get user by email address
export const getUserByEmail = async (email: string) => {
   try {
      return await db.user.findUnique({ where: { email } });
   } catch (error: unknown) {
      return serverError(error, 'Failed to fetch user');
   }
};

// Get user by ID
export const getUserById = async (id: string) => {
   try {
      return await db.user.findUnique({ where: { id } });
   } catch (error: unknown) {
      return serverError(error, 'Failed to fetch user');
   }
};