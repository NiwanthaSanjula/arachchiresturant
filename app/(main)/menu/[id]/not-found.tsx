// app/(main)/menu/[id]/not-found.tsx
// Shown when getProductById returns null or notFound() is called
// in the single product page. More specific than the global 404.

import Link from "next/link";
import { MdRestaurantMenu } from "react-icons/md";
import { FiArrowLeft } from "react-icons/fi";

export default function ProductNotFound() {
    return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
            <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2
        w-[400px] h-[200px] bg-primary/5 rounded-full blur-[80px]" />

            <div className="relative z-10 text-center max-w-sm">
                <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-white/5
          flex items-center justify-center mx-auto mb-6">
                    <MdRestaurantMenu className="w-8 h-8 text-neutral-600" />
                </div>

                <h1 className="text-3xl font-black text-white uppercase font-oswald mb-3">
                    Item Not Found
                </h1>

                <p className="text-neutral-500 text-sm mb-8">
                    This menu item doesn&apos;t exist or may have been removed.
                </p>

                <Link
                    href="/menu"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-white
            text-black font-black uppercase tracking-wider text-xs px-6 py-3
            rounded-xl transition-colors font-oswald"
                >
                    <FiArrowLeft className="w-4 h-4" />
                    Back to Menu
                </Link>
            </div>
        </div>
    );
}