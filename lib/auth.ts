// This is a central auth config
// Support two methods: emal+password (Credentials) and Google OAuth.

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import type { User as NextAuthUser } from "next-auth";
import { connectDB } from "./db";
import User from "@/models/User";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
    // Spread the base config — brings in pages, session strategy, and authorized callback
    ...authConfig,

    providers: [
        // Google OAuth provider___________________________________________________________________________
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),

        // Credentials Provider (Email + Password)_________________________________________________________
        // Traditional login form
        Credentials({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },

            // authorize() only runs when the user submits the login form.
            // Must return a user object on success, or null/throw on failure.
            async authorize(credentials): Promise<NextAuthUser | null> {
                // This function runs on the server when a user submits the login form

                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Email and password are required");
                }

                await connectDB();

                // Find the user by email - we explicity select password since it's hidden by default
                const user = await User.findOne({ email: credentials.email }).select("+password");

                if (!user || !user.password) {
                    throw new Error("No account found with this email");
                }

                // Compare the submitted password with the stored hash
                const isPasswordValid = await bcrypt.compare(credentials.password as string, user.password);

                if (!isPasswordValid) {
                    throw new Error("Invalid password");
                }

                // Return the user object (without password)
                // This user object will be stored in the JWT token
                return {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                    image: user.image ?? null,
                    role: user.role,
                };
            },
        }),
    ],

    callbacks: {
        ...authConfig.callbacks,

        async signIn({
            user,
            account
        }) {
            // Credentials users are already validated in authorize() above
            if (account?.provider === "credentials") return true;

            if (account?.provider === "google") {
                try {
                    await connectDB();

                    const existingUser = await User.findOne({ email: user.email });

                    if (!existingUser) {
                        // First time signing in with Google — create their account
                        await User.create({
                            name: user.name as string,
                            email: user.email as string,
                            image: user.image as string,
                            role: "user",
                            // No password — Google handles their authentication
                        });
                    }

                    return true;
                } catch (error) {
                    console.error("Error during Google sign-in:", error);
                    // Returning false cancels the sign-in and redirects to error page
                    return false;
                }
            }

            // Block any provider we haven't explicitly allowed
            return false;
        },



        // JWT Callback_______________________________________________________________________________________
        // Runs when a JWT is created or updated
        // We add custom field (like 'role') to the token here.
        async jwt({ token, user, trigger, session }) {
            // Initial sign in
            if (user) {
                token.id = user.id as string;
                token.role = user.role ?? "user";
            }

            // Auto-heal stale UUID cookies or Google OAuth mismatch IDs
            if (token.email && !mongoose.Types.ObjectId.isValid(token.id as string)) {
                await connectDB();
                const dbUser = await User.findOne({ email: token.email }).lean();
                if (dbUser) {
                    token.id = dbUser._id.toString(); // real MongoDB ObjectId
                    token.role = dbUser.role;
                }
            }

            if (trigger === "update" && session) {
                token.name = session.name;
                token.image = session.image;
            }

            return token;
        },

        // Session Callback__________________________________________________________________________________
        // Run when session is accessed with auth() or useSession()
        // Exposing token token data to the session so components can read it
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as "user" | "admin";
            }
            return session;
        }
    }
})