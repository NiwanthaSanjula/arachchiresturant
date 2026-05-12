import { getAllOrders } from "@/lib/actions/admin.actions";
import OrdersTable from "@/components/dashboard/OrdersTable";
import OrdersFilter from "@/components/dashboard/OrdersFilter";
import Link from "next/link";
import { Suspense } from "react";

interface Props {
    searchParams: Promise<{ status?: string; page?: string }>;
}

export default async function AdminOrdersPage({ searchParams }: Props) {
    const { page: pageParam, status } = await searchParams;
    const page = Number(pageParam) || 1;

    const { orders, total, pages } = await getAllOrders(page, status);

    return (
        <div className="space-y-6 pt-2">

            {/* Header */}
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="text-[10px] text-primary uppercase tracking-[0.4em] font-semibold mb-2 flex items-center gap-2">
                        <span className="h-px w-6 bg-primary inline-block" />
                        Admin
                    </p>
                    <h1
                        className="text-4xl sm:text-5xl font-black text-white uppercase leading-none flex items-baseline gap-3"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Orders
                        <span className="text-neutral-700 text-2xl">{total}</span>
                    </h1>
                </div>
            </div>

            {/* Filter tabs */}
            <Suspense fallback={
                <div className="flex gap-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="h-8 w-20 bg-neutral-800 rounded-full animate-pulse" />
                    ))}
                </div>
            }>
                <OrdersFilter currentStatus={status ?? "all"} />
            </Suspense>

            {/* Table */}
            <OrdersTable key={status ?? "all"} orders={orders} />

            {/* Pagination */}
            {pages > 1 && (
                <div className="flex justify-center gap-2 pt-2">
                    {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                        <Link
                            key={p}
                            href={`?page=${p}${status ? `&status=${status}` : ""}`}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black uppercase transition-colors
                                ${p === page
                                    ? "bg-primary text-black"
                                    : "bg-neutral-900 border border-white/5 text-neutral-500 hover:text-white hover:border-white/15"
                                }`}
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {p}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}