// Shown when Next.js can't find a matching route.
// Also shown when you call notFound() in a server component.

import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFoundPage() {
    return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2
        w-[500px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />

            <div className="relative z-10 text-center max-w-md">
                {/* Big 404 */}
                <p
                    className="text-[120px] sm:text-[160px] font-black text-primary/20 leading-none
            select-none font-oswald"
                >
                    404
                </p>

                <h1 className="text-3xl font-black text-white uppercase font-oswald -mt-4 mb-3">
                    Page Not Found
                </h1>

                <p className="text-neutral-500 text-sm mb-8 leading-relaxed">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>

                <div className="flex items-center justify-center gap-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-primary hover:bg-white
              text-black font-black uppercase tracking-wider text-xs px-6 py-3
              rounded-xl transition-colors font-oswald"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Go Home
                    </Link>
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800
              border border-white/5 text-white font-black uppercase tracking-wider
              text-xs px-6 py-3 rounded-xl transition-colors font-oswald"
                    >
                        Browse Menu
                    </Link>
                </div>
            </div>
        </div>
    );
}