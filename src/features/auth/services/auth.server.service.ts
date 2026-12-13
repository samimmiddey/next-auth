import { serverError } from "@/lib/server-error";
import { loginSchema, registerSchema } from "../schemas/auth.schema";
import { AppError } from "@/lib/app-error";
import { CreateUserParams, CreateUser, LoginParams, Login } from "../types/auth.types";
import bcrypt from 'bcrypt';
import db from "@/lib/db";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

// Create a user
export const createUser = async (data: CreateUserParams): Promise<CreateUser> => {
   try {
      // Validate parameters
      const validatedFields = registerSchema.safeParse(data);

      if (!validatedFields.success) {
         throw new AppError('Validation failed', 400);
      }

      const { email, password, name } = validatedFields.data;

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const existingUser = await db.user.findUnique({
         where: {
            email
         }
      });

      // Check existing user
      if (existingUser) {
         throw new AppError('Email already exists', 400);
      }

      // Create user
      await db.user.create({
         data: {
            name,
            email,
            password: hashedPassword
         }
      });

      return {
         success: true,
         message: "User created"
      };
   } catch (error: unknown) {
      return serverError(error, 'Failed to create user');
   }
};

// Login
export const login = async (data: LoginParams): Promise<Login> => {
   try {
      const validatedData = loginSchema.safeParse(data);

      if (!validatedData.success) {
         throw new AppError('Failed to validate data', 400);
      }

      const { email, password } = validatedData.data;

      await signIn("credentials", {
         email,
         password,
         redirect: false
      });

      return {
         success: true,
         message: "Logged in"
      };
   } catch (error: unknown) {
      if (error instanceof AuthError && error.type === 'CredentialsSignin') {
         throw new AppError('Invalid email or password', 401);
      }

      return serverError(
         error,
         "Something went wrong"
      );
   }
};