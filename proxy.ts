import NextAuth from 'next-auth';
import { authConfig } from "@/lib/auth.config";

// Lightweight NextAuth instance - no providers, just session reading + authorized callback
export const { auth: middleware } = NextAuth(authConfig);

export default middleware;

export const config = {
    // Run middleware on all routes EXCEPT:
    //      - Next.js internals
    //      - Static files (png, jpg, svg,...)
    //      - API routes (they handle their own auth checks)

    matcher: [
        "/((?!api|_next/static|_next/image|favicon\\.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp)).*)",
    ],
}