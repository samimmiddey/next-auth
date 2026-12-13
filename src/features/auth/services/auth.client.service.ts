"use client";

import { api } from "@/lib/api";
import { CreateUser, CreateUserParams, CreateUserResponse, Login, LoginParams, LoginResponse } from "../types/auth.types";
import { CREATE_USER, LOGIN } from "@/constants/query-urls";
import { AppError } from "@/lib/app-error";
import { clientError } from "@/lib/client-error";

// Create a user
export const createUser = async (data: CreateUserParams): Promise<CreateUser> => {
   try {
      const res = await api.post(CREATE_USER, { json: data }).json<CreateUserResponse>();

      if (!res.success) {
         throw new AppError(res.error);
      }

      return res.data;
   } catch (error) {
      return clientError(
         error,
         "Failed to create user"
      );
   }
};

// Login
export const login = async (data: LoginParams): Promise<Login> => {
   try {
      const res = await api.post(LOGIN, { json: data }).json<LoginResponse>();

      if (!res.success) {
         throw new AppError(res.error);
      }

      return res.data;
   } catch (error: unknown) {
      return clientError(
         error,
         "Something went wrong"
      );
   }
};