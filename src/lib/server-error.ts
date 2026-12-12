import { AppError } from "./app-error";

export const serverError = (error: unknown, message: string): never => {
   if (error instanceof AppError) throw error;

   console.log(error);
   throw new AppError(message);
};