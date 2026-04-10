// proxy.ts (Root folder)
import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

// Create a separate, LIGHTWEIGHT instance for the Edge runtime
const { auth } = NextAuth(authConfig);

export default auth; // This is now a clean function for Next.js

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon\\.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp)).*)"],
}