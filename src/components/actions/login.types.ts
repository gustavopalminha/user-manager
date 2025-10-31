import { z } from 'zod'

export const loginSchema = z.object({
    username: z.string(),
    password: z.string(),
})

export const loginOutputSchema = z.object({
    error: z.string().optional(),
})

export type LoginSchemaType = z.infer<typeof loginSchema>;

export type LoginOutputSchemaType = z.infer<typeof loginOutputSchema>;