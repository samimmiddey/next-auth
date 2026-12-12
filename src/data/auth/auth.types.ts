import { LoginSchemaTypes, RegisterSchemaTypes } from "@/features/auth/schemas/auth.schema";

interface LoginFields {
   name: keyof LoginSchemaTypes;
   type: string;
   placeholder: string;
   label: string;
}

export interface LoginTypes {
   title: string;
   desc: string;
   fields: LoginFields[];
}

interface RegisterFields {
   name: keyof RegisterSchemaTypes;
   type: string;
   placeholder: string;
   label: string;
}

export interface RegisterTypes {
   title: string;
   desc: string;
   fields: RegisterFields[];
} 