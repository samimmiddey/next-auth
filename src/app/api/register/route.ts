import { createUser } from "@/features/auth/services/auth.server.service";
import { CreateUserParams } from "@/features/auth/types/auth.types";
import { apiFailure, apiSucess } from "@/lib/api-error";

export async function POST(req: Request) {
   try {
      const body: CreateUserParams = await req.json().catch(() => null);

      const res = await createUser(body);

      return apiSucess(res, 200);
   } catch (error: unknown) {
      return apiFailure(error);
   }
}