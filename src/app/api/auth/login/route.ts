import { login } from "@/features/auth/services/auth.server.service";
import { LoginParams } from "@/features/auth/types/auth.types";
import { apiFailure, apiSucess } from "@/lib/api-error";

export async function POST(req: Request) {
   try {
      const body: LoginParams = await req.json().catch(() => null);

      const res = await login(body);

      return apiSucess(res, 200);
   } catch (error: unknown) {
      return apiFailure(error);
   }
}