// Server Component — fetches orders on the server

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
        <div className="min-h-screen px-4 py-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold mb-2">My Orders</h1>
                <p className="text-neutral-400 mb-8">
                    {orders.length} {orders.length === 1 ? "order" : "orders"} placed
                </p>

                {orders.length === 0 ? (
                    // Empty state
                    <div className="text-center py-24">
                        <FiPackage className="w-16 h-16 text-neutral-600 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold mb-2">No orders yet</h2>
                        <p className="text-neutral-400 mb-6">
                            When you place an order it will appear here
                        </p>
                        <Link
                            href="/menu"
                            className="bg-primary hover:bg-primary/75 text-white font-semibold 
                px-8 py-3 rounded-xl transition-colors"
                        >
                            Order Now
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <OrderCard key={order._id} order={order} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}