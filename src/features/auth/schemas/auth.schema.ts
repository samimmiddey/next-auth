import z from "zod";

const passwordRegex = /^(?=.*[A-Z])[A-Za-z0-9]{6,}$/;

export const loginSchema = z.object({
   email: z.email({ error: 'Please enter a valid email address' }),
   password: z
      .string()
      .regex(passwordRegex, 'The password must contain letters and numbers only, with one being uppercase letter and minimum 6 in length')
});

export type LoginSchemaTypes = z.infer<typeof loginSchema>;

export const registerSchema = loginSchema.extend({
   name: z
      .string("Please enter a valid name")
      .min(3, "Name must at least contain 3 letters"),
   confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
   error: 'Password do not match',
   path: ['confirmPassword']
});

export type RegisterSchemaTypes = z.infer<typeof registerSchema>;