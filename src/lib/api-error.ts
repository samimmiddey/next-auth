import { AppError } from "./app-error";

export const apiSucess = <T>(data: T, status: 200) => {
   return Response.json({ success: true, data }, { status });
};

export const apiFailure = (error: unknown) => {
   const { message, status } = error as AppError;

   return Response.json({ success: false, error: message }, { status });
};