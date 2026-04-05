/* This is the API route that NextAuth uses to handle auth requestS
 The [...nextauth] catch-all means this handles:
    - POST /api/auth/signin
    - GET /api/auth/session
    - POST /api/auth/signout
    - GET /api/auth/callback/google
    etc.
 */

export { handlers as GET, handlers as POST } from "@/lib/auth";
