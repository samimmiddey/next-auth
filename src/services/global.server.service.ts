import db from "@/lib/db";
import { serverError } from "@/lib/server-error";

export const getUserByEmail = async (email: string) => {
   try {
      return await db.user.findUnique({ where: { email } });
   } catch (error: unknown) {
      return serverError(error, 'Failed to fetch user');
   }
};