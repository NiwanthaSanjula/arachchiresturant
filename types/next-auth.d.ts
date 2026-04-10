// Extends NextAuth's built-in TypeScript types to include our custom fields.
// Without this file, TypeScript won't know about 'id' or 'role' on the session

import "next-auth/jwt";

declare module 'next-auth' {
    interface Session {
        user: {
            id: string
            name: string
            email: string
            image?: string
            role: "user" | "admin"
        }
    }

    // Augment the User object returned from authorized()
    interface User {
        role?: "user" | "admin"
    }
}

// Augment the JWT token type
declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        role: "user" | "admin";
    }
}