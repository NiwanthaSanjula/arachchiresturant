/** 
 * NextAuth's SessionProvider uses React Context to share the auth session across the client components.
 * It must wrap the entire application in the root layout.
 * We put it in its own file because it needs the "use client" but root layout.tsx should ideally stay a server component.
*/

"use client"

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";

export default function SessionProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>;
}