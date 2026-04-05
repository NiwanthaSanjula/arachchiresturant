import React from "react";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="relative z-10 w-full max-w-4xl mx-auto">
                {children}
            </div>
        </div>
    )
}