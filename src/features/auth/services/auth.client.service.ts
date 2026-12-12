import { api } from "@/lib/api";
import { CreateUser, CreateUserParams, CreateUserResponse } from "../types/auth.types";
import { CREATE_USER } from "@/constants/query-urls";
import { AppError } from "@/lib/app-error";
import { clientError } from "@/lib/client-error";

export const createUser = async (data: CreateUserParams): Promise<CreateUser> => {
   try {
      const res = await api.post(CREATE_USER, { json: data }).json<CreateUserResponse>();

      if (!res.success) {
         throw new AppError('Failed to create user');
      }

      return res.data;
   } catch (error) {
      return clientError({
         error,
         message: "Failed to create user"
      });
   }
};