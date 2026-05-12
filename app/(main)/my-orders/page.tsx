import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyOrders } from "@/lib/actions/order.actions";
import { IOrderClient } from "@/types/order";
import OrderCard from "@/components/orders/OrderCard";
import Link from "next/link";
import { FiPackage } from "react-icons/fi";

export const metadata = { title: "My Orders" };

export default async function MyOrdersPage() {
    const session = await auth();
    if (!session) redirect("/login?callbackUrl=/my-orders");

    const { data: orders } = (await getMyOrders()) as { data: IOrderClient[] };

    return (
        <div className="relative min-h-screen bg-neutral-950 px-4 sm:px-6 py-8 pt-24 overflow-x-hidden">

            {/* Ambient top glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-primary/8 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto">

                {/* Page header */}
                <div className="mb-10 md:mb-14">
                    <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-3">
                        <span className="h-px w-8 bg-primary inline-block" />
                        Arachchi Restaurant
                    </p>
                    <h1
                        className="text-5xl sm:text-6xl md:text-7xl font-black uppercase leading-[0.92] text-white"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Your <span className="text-primary italic">Orders</span>
                    </h1>
                    <p className="text-neutral-500 text-sm mt-4">
                        {orders.length} {orders.length === 1 ? "order" : "orders"} placed
                    </p>
                </div>

                {/* ── Empty state ── */}
                {orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 text-center">
                        <div className="w-24 h-24 rounded-full bg-neutral-900 border border-white/5
                                        flex items-center justify-center mb-6">
                            <FiPackage className="w-10 h-10 text-neutral-600" />
                        </div>
                        <h2
                            className="text-2xl font-black uppercase text-white mb-2"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            No Orders Yet
                        </h2>
                        <p className="text-neutral-500 text-sm mb-8 max-w-xs">
                            When you place an order it will appear here.
                        </p>
                        <Link
                            href="/menu"
                            className="bg-primary hover:bg-white text-black text-xs font-black
                                       uppercase tracking-widest px-10 py-3.5 rounded-xl
                                       transition-colors duration-200"
                        >
                            Browse Menu
                        </Link>
                    </div>

                ) : (
                    /* ── Orders grid ── */
                    <div className="grid grid-cols-1 gap-4">
                        {orders.map((order) => (
                            <OrderCard key={order._id} order={order} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}