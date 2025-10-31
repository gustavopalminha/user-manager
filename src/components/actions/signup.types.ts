import { z } from 'zod'

export const signupSchema = z.object({
    username: z.string().nonempty("Username is required"),
    password: z.string().min(2, "Password must be at least 2 characters long"),
    confirmPassword: z.string().nonempty("Please confirm your password"),
}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    }
);

export const signupOutputSchema = z.object({
    error: z.string().optional(),
    success: z.string().optional(),
})

export type SignupSchemaType = z.infer<typeof signupSchema>;

export type SignupOutputSchemaType = z.infer<typeof signupOutputSchema>;