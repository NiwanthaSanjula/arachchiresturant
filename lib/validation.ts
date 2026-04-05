// Zod schemas define the rules for form data.
// We use the same schemas on both client (form validation) and server (API validation).
// This prevents inconsistency between frontend and backend rules.

import { email, z } from 'zod';

// Login form Schema________________________________________________________________________
export const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address").toLowerCase(),
    password: z.string().min(1, "Password is required"),
});

// Register form Schema_____________________________________________________________________
export const registerSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name cannot exceed 100 characters")
        .trim(),
    email: z
        .string()
        .email("Please enter a valid email address")
        .toLowerCase(),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters")
        .max(100, "Password is too long")
        .trim(),
    confirmPassword: z
        .string()
        .min(6, "Confirm Password must be at least 6 characters")
        .max(100, "Confirm Password is too long")
        .trim(),
}).refine((data) => data.password === data.confirmPassword, {
    // Cross-filed validation: both password filed must match
    message: "Passwords do not match",
    path: ["confirmPassword"], // Show this error on the confirm password filed
});

// Typestript types inferred from schemas - no need to define them seperately
export type loginInput = z.infer<typeof loginSchema>;
export type registerinput = z.infer<typeof registerSchema>;