import { getDashboardStats, getRevenueChart } from "@/lib/actions/admin.actions";
import StatsCard from "@/components/dashboard/StatsCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import Link from "next/link";
import {
    MdShoppingBag, MdPeople, MdRestaurantMenu, MdAttachMoney,
} from "react-icons/md";
import { FiArrowRight } from "react-icons/fi";

interface RecentOrder {
    _id: string;
    user?: { name: string; email: string } | null;
    total: number;
    status: string;
}

const STATUS_STYLES: Record<string, { pill: string; dot: string }> = {
    pending: { pill: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", dot: "bg-yellow-400" },
    preparing: { pill: "bg-blue-500/10   text-blue-400   border-blue-500/20", dot: "bg-blue-400" },
    delivered: { pill: "bg-green-500/10  text-green-400  border-green-500/20", dot: "bg-green-400" },
    cancelled: { pill: "bg-red-500/10    text-red-400    border-red-500/20", dot: "bg-red-400" },
};

export default async function DashboardPage() {
    const [stats, chartData] = await Promise.all([
        getDashboardStats(),
        getRevenueChart(),
    ]);

    return (
        <div className="space-y-8 pt-2">

            {/* ── Page header ── */}
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-[10px] text-primary uppercase tracking-[0.4em] font-semibold mb-2 flex items-center gap-2">
                        <span className="h-px w-6 bg-primary inline-block" />
                        Admin
                    </p>
                    <h1
                        className="text-4xl sm:text-5xl font-black text-white uppercase leading-none"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Overview
                    </h1>
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-neutral-900 border border-white/5 rounded-xl px-4 py-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Live data</span>
                </div>
            </div>

            {/* ── Stats grid ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <StatsCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={<MdShoppingBag className="w-5 h-5" />}
                    color="primary"
                />
                <StatsCard
                    title="Revenue"
                    value={`Rs. ${stats.totalRevenue.toLocaleString()}`}
                    icon={<MdAttachMoney className="w-5 h-5" />}
                    color="green"
                    sub="Paid only"
                />
                <StatsCard
                    title="Customers"
                    value={stats.totalUsers}
                    icon={<MdPeople className="w-5 h-5" />}
                    color="blue"
                />
                <StatsCard
                    title="Products"
                    value={stats.totalProducts}
                    icon={<MdRestaurantMenu className="w-5 h-5" />}
                    color="purple"
                />
            </div>

            {/* ── Revenue chart ── */}
            <RevenueChart data={chartData} />

            {/* ── Recent orders ── */}
            <div className="bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden">

                {/* Card header */}
                <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-white/5">
                    <div>
                        <p className="text-[10px] text-neutral-600 uppercase tracking-widest mb-1">
                            Latest Activity
                        </p>
                        <h3
                            className="text-lg font-black text-white uppercase"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Recent Orders
                        </h3>
                    </div>
                    <Link
                        href="/dashboard/orders"
                        className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest
                                   font-bold text-neutral-500 hover:text-primary transition-colors"
                    >
                        View All <FiArrowRight className="w-3 h-3" />
                    </Link>
                </div>

                {/* Orders list */}
                <div className="divide-y divide-white/5">
                    {stats.recentOrders.length === 0 ? (
                        <p className="text-neutral-600 text-sm text-center py-12">No orders yet</p>
                    ) : (
                        (stats.recentOrders as RecentOrder[]).map((order) => {
                            const s = STATUS_STYLES[order.status] ?? STATUS_STYLES.pending;
                            return (
                                <div
                                    key={order._id}
                                    className="flex items-center justify-between px-5 sm:px-6 py-4
                                               hover:bg-white/2 transition-colors"
                                >
                                    {/* User info */}
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-8 h-8 rounded-xl bg-neutral-800 border border-white/5
                                                        flex items-center justify-center shrink-0">
                                            <span
                                                className="text-xs font-black text-neutral-400"
                                                style={{ fontFamily: "'Oswald', sans-serif" }}
                                            >
                                                {(order.user?.name ?? "G")[0].toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-white text-sm font-semibold truncate">
                                                {order.user?.name ?? "Guest"}
                                            </p>
                                            <p className="text-neutral-600 text-xs truncate hidden sm:block">
                                                {order.user?.email ?? ""}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Status + amount */}
                                    <div className="flex items-center gap-3 shrink-0">
                                        <span className={`hidden sm:inline-flex items-center gap-1.5 text-[10px]
                                                          font-bold uppercase tracking-widest px-2.5 py-1
                                                          rounded-full border ${s.pill}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                                            {order.status}
                                        </span>
                                        <p
                                            className="text-primary font-black text-sm"
                                            style={{ fontFamily: "'Oswald', sans-serif" }}
                                        >
                                            Rs. {order.total.toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}