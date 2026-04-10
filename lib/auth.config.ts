import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
    pages: {
        signIn: '/login',
        error: '/login',
    },

    session: { strategy: "jwt" },

    providers: [],

    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const isAdmin = auth?.user.role === "admin"

            const isAuthRoute = nextUrl.pathname.startsWith('/login') || nextUrl.pathname.startsWith('/register');

            const isPrivateRoute = nextUrl.pathname.startsWith('/profile') ||
                nextUrl.pathname.startsWith('/cart') ||
                nextUrl.pathname.startsWith('/my-orders');

            const isAdminRoute = nextUrl.pathname.startsWith('/dashboard');

            // If logged in and trying to access auth pages -> Redirect to home
            if (isLoggedIn && isAuthRoute) {
                return Response.redirect(new URL('/', nextUrl.origin))
            }

            // If trying to access pribvate area and not logged in -> Redirect to login
            if (isPrivateRoute && !isLoggedIn) return false;

            // If trying to access admin area and not an admin -> Redirect to home
            if (isAdminRoute && !isAdmin) {
                return Response.redirect(new URL('/', nextUrl.origin))
            }

            return true;
        },
    },
}