import { z } from 'zod';

export const signUpSchema = z.object({
    body: z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters long"),
        firstName: z.string().min(1, "First name is required").max(100),
        lastName: z.string().max(100).optional(),
        phone: z.string().max(30).optional(),
    })
});