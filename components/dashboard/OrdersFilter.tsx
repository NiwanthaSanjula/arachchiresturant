"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useTransition } from "react";

const FILTERS = [
    { label: "All", value: "all", dot: null },
    { label: "Pending", value: "pending", dot: "bg-yellow-400" },
    { label: "Preparing", value: "preparing", dot: "bg-blue-400" },
    { label: "Delivered", value: "delivered", dot: "bg-green-400" },
    { label: "Cancelled", value: "cancelled", dot: "bg-red-400" },
];

export default function OrdersFilter({ currentStatus }: { currentStatus: string }) {
    const router = useRouter();
    const pathname = usePathname();       // always /dashboard/orders
    const searchParams = useSearchParams();   // current query string
    const [isPending, startTransition] = useTransition();

    const handleFilter = (value: string) => {
        // Build a new URLSearchParams from the current ones
        // so we don't accidentally drop other params like ?page=
        const params = new URLSearchParams(searchParams.toString());

        if (value === "all") {
            // Remove status filter entirely — show all orders
            params.delete("status");
        } else {
            params.set("status", value);
        }

        // Always reset to page 1 when filter changes
        // Otherwise you might land on page 3 of "pending" when there's only 1 page
        params.delete("page");

        const query = params.toString();
        const url = query ? `${pathname}?${query}` : pathname;

        startTransition(() => {
            router.push(url);
        });
    };

    return (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {FILTERS.map(({ label, value, dot }) => {
                const isActive = currentStatus === value;

                return (
                    <button
                        key={value}
                        onClick={() => handleFilter(value)}
                        disabled={isPending}
                        className={`relative whitespace-nowrap flex items-center gap-2 px-4 py-2
              rounded-full text-xs font-black uppercase tracking-widest
              transition-colors duration-200 disabled:opacity-60
              ${isActive
                                ? "text-black"
                                : "text-neutral-500 bg-neutral-900 border border-white/5 hover:text-white hover:border-white/15"
                            }`}
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        {/* Animated pill background for active state */}
                        {isActive && (
                            <motion.span
                                layoutId="orderFilterPill"
                                className="absolute inset-0 rounded-full bg-primary"
                                transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                            />
                        )}
                        {dot && (
                            <span className={`relative z-10 w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
                        )}
                        <span className="relative z-10">{label}</span>
                    </button>
                );
            })}
        </div>
    );
}