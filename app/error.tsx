// app/error.tsx
// Global error boundary — catches any unhandled error during rendering.
// Must be "use client" — Next.js requires this for error boundaries.
// The error prop contains the thrown error.
// The reset function re-renders the segment that threw.

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FiRefreshCw, FiAlertTriangle } from "react-icons/fi";

interface ErrorPageProps {
    error: Error & { digest?: string }; // digest is Next.js's server error ID
    reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    useEffect(() => {
        // Log to your error tracking service here (e.g. Sentry)
        console.error("[Global Error]", error);
    }, [error]);

    return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2
        w-[500px] h-[300px] bg-red-500/5 rounded-full blur-[100px]" />

            <div className="relative z-10 text-center max-w-md">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20
          flex items-center justify-center mx-auto mb-6">
                    <FiAlertTriangle className="w-8 h-8 text-red-400" />
                </div>

                <h1 className="text-3xl font-black text-white uppercase font-oswald mb-3">
                    Something Went Wrong
                </h1>

                <p className="text-neutral-500 text-sm mb-2 leading-relaxed">
                    An unexpected error occurred. Our team has been notified.
                </p>

                {/* Show digest in development only — never expose raw errors in production */}
                {process.env.NODE_ENV === "development" && error.message && (
                    <p className="text-red-400/70 text-xs font-mono bg-red-500/5 border
            border-red-500/10 rounded-xl px-4 py-3 mb-6 text-left break-all">
                        {error.message}
                    </p>
                )}

                <div className="flex items-center justify-center gap-4 mt-6">
                    <button
                        onClick={reset}
                        className="inline-flex items-center gap-2 bg-primary hover:bg-white
              text-black font-black uppercase tracking-wider text-xs px-6 py-3
              rounded-xl transition-colors font-oswald"
                    >
                        <FiRefreshCw className="w-4 h-4" />
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800
              border border-white/5 text-white font-black uppercase tracking-wider
              text-xs px-6 py-3 rounded-xl transition-colors font-oswald"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}