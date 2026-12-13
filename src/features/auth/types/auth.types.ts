import { BaseResponse } from "@/types/api.types";

export interface CreateUserParams {
   name: string;
   email: string;
   password: string;
}

export interface CreateUser {
   success: boolean;
   message: string;
}

export type CreateUserResponse = BaseResponse<CreateUser>;

export type LoginParams = Omit<CreateUserParams, 'name'>;

export interface Login {
   success: boolean;
   message: string;
}

export type LoginResponse = BaseResponse<Login>;