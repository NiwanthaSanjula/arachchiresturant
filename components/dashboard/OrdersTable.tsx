"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { updateOrderStatus } from "@/lib/actions/admin.actions";
import { FiChevronDown, FiPackage, FiMapPin, FiClock } from "react-icons/fi";
import { MdPayment } from "react-icons/md";
import toast from "react-hot-toast";
import Image from "next/image";

const STATUSES = ["pending", "preparing", "delivered", "cancelled"];

const STATUS_STYLES: Record<string, { pill: string; dot: string }> = {
    pending: { pill: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", dot: "bg-yellow-400" },
    preparing: { pill: "bg-blue-500/10   text-blue-400   border-blue-500/20", dot: "bg-blue-400" },
    delivered: { pill: "bg-green-500/10  text-green-400  border-green-500/20", dot: "bg-green-400" },
    cancelled: { pill: "bg-red-500/10    text-red-400    border-red-500/20", dot: "bg-red-400" },
};

const PAYMENT_STYLES: Record<string, string> = {
    unpaid: "text-yellow-400",
    paid: "text-green-400",
    refunded: "text-red-400",
};

interface Order {
    _id: string;
    user?: { name: string; email: string };
    items: { name: string; price: number; qty: number; image: string }[];
    total: number;
    deliveryFee: number;
    status: string;
    paymentMethod: string;
    paymentStatus: string;
    address: string;
    createdAt: string;
}

export default function OrdersTable({ orders: initialOrders }: { orders: Order[] }) {
    const [orders, setOrders] = useState(initialOrders);
    const [expanded, setExpanded] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const handleStatusChange = (orderId: string, newStatus: string) => {
        startTransition(async () => {
            const result = await updateOrderStatus(orderId, newStatus);
            if (result.success) {
                setOrders((prev) =>
                    prev.map((o) => o._id === orderId ? { ...o, status: newStatus } : o)
                );
                toast.success("Status updated");
            } else {
                toast.error("Failed to update status");
            }
        });
    };

    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24
                            bg-neutral-900 border border-white/5 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-neutral-800 border border-white/5
                                flex items-center justify-center mb-4">
                    <FiPackage className="w-6 h-6 text-neutral-600" />
                </div>
                <p
                    className="text-white font-black uppercase text-lg"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    No Orders Found
                </p>
                <p className="text-neutral-600 text-xs mt-1">Try a different filter</p>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {orders.map((order) => {
                const s = STATUS_STYLES[order.status] ?? STATUS_STYLES.pending;
                const isOpen = expanded === order._id;

                return (
                    <div
                        key={order._id}
                        className="bg-neutral-900 border border-white/5 hover:border-white/10
                                   rounded-2xl overflow-hidden transition-colors duration-200"
                    >
                        {/* ── Row header ── */}
                        <div
                            className="flex flex-wrap items-center gap-3 sm:gap-4 p-4 cursor-pointer"
                            onClick={() => setExpanded(isOpen ? null : order._id)}
                        >
                            {/* Avatar initial */}
                            <div className="w-9 h-9 rounded-xl bg-neutral-800 border border-white/5
                                            flex items-center justify-center shrink-0">
                                <span
                                    className="text-sm font-black text-neutral-400"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {(order.user?.name ?? "G")[0].toUpperCase()}
                                </span>
                            </div>

                            {/* Customer */}
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-semibold truncate">
                                    {order.user?.name ?? "Deleted User"}
                                </p>
                                <p className="text-neutral-600 text-[10px] font-mono">
                                    #{order._id.slice(-8).toUpperCase()}
                                </p>
                            </div>

                            {/* Payment — hidden on mobile */}
                            <div className="hidden sm:block text-right">
                                <p className="text-neutral-600 text-[9px] uppercase tracking-widest mb-0.5">
                                    Payment
                                </p>
                                <p className={`text-[11px] font-bold capitalize ${PAYMENT_STYLES[order.paymentStatus]}`}>
                                    {order.paymentMethod} · {order.paymentStatus}
                                </p>
                            </div>

                            {/* Total */}
                            <div className="text-right">
                                <p className="text-neutral-600 text-[9px] uppercase tracking-widest mb-0.5">
                                    Total
                                </p>
                                <p
                                    className="text-primary font-black text-sm"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    Rs. {order.total.toLocaleString()}
                                </p>
                            </div>

                            {/* Status select */}
                            <div onClick={(e) => e.stopPropagation()}>
                                <select
                                    value={order.status}
                                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                    disabled={isPending}
                                    className={`text-[10px] font-black uppercase tracking-widest
                                                px-3 py-1.5 rounded-full border cursor-pointer
                                                bg-transparent focus:outline-none
                                                disabled:opacity-50 ${s.pill}`}
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {STATUSES.map((s) => (
                                        <option key={s} value={s}
                                            className="bg-neutral-800 text-white capitalize">
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Chevron */}
                            <motion.div
                                animate={{ rotate: isOpen ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="text-neutral-600 shrink-0"
                            >
                                <FiChevronDown className="w-4 h-4" />
                            </motion.div>
                        </div>

                        {/* ── Expanded details ── */}
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                >
                                    <div className="border-t border-white/5 p-4 space-y-4 bg-neutral-800/30">

                                        {/* Items */}
                                        <div>
                                            <p className="text-[9px] text-neutral-600 uppercase tracking-widest mb-3">
                                                Order Items
                                            </p>
                                            <div className="space-y-2">
                                                {order.items.map((item, i) => (
                                                    <div key={i} className="flex items-center gap-3">
                                                        <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-neutral-700 shrink-0 border border-white/5">
                                                            <Image
                                                                src={item.image}
                                                                alt={item.name}
                                                                fill
                                                                className="object-cover"
                                                                sizes="44px"
                                                            />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-white text-sm truncate">{item.name}</p>
                                                            <p className="text-neutral-500 text-xs">
                                                                Rs. {item.price.toLocaleString()} × {item.qty}
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-primary text-sm font-black shrink-0"
                                                            style={{ fontFamily: "'Oswald', sans-serif" }}
                                                        >
                                                            Rs. {(item.price * item.qty).toLocaleString()}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Meta row */}
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/5">
                                            <div className="flex items-start gap-2">
                                                <FiMapPin className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                                                <p className="text-neutral-400 text-xs leading-relaxed">{order.address}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MdPayment className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                                                <p className="text-neutral-400 text-xs capitalize">
                                                    {order.paymentMethod} · {order.paymentStatus}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <FiClock className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                                                <p className="text-neutral-500 text-xs">
                                                    {new Date(order.createdAt).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}