// "user server" means this entire file will run on the server.
// The register form calls registerAction() directly -  no fetch() or API route needed.

"use server"

import bcrypt from "bcryptjs"
import { connectDB } from "../db"
import User from "@/models/User"
import { registerSchema } from "../validation"

// The shape of what every action returns back to the form
export interface ActionResult {
    success: boolean;
    message: string;
    // Filed-level errors - key is the filed name, value is array of error message
    // e.g. { email: ["This email is already registered"]}
    errors?: Record<string, string[]>
}

// Register Action
export async function registerAction(formData: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}): Promise<ActionResult> {

    // Revalidate on the server with zod
    // client side validation can be bypassed (DevTools, Postman,...)
    // so we always validate again on the server before touching the database
    const parsed = registerSchema.safeParse(formData);

    if (!parsed.success) {
        return {
            success: false,
            message: "Please fix the error below.",
            // .flatted().filedErrors gives us { filedName: ["error message"]}
            errors: parsed.error.flatten().fieldErrors as Record<string, string[]>
        };
    }

    const { name, email, password } = parsed.data;

    try {
        await connectDB();

        const existingUser = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if (existingUser) {
            return {
                success: false,
                message: "This email is already registered.",
                errors: { email: ["An account with this email already exists."] }
            };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: "user"
        });

        return {
            success: true,
            message: "Account created successfully!"
        }

    } catch (error) {
        console.log("Registration error:", error);
        return {
            success: false,
            message: "Something went wrong. Please try again."
        }
    }


}