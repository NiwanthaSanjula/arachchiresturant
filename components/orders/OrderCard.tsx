"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiPackage, FiMapPin, FiClock } from "react-icons/fi";
import { IOrderClient } from "@/types/order";

const STATUS_CONFIG: Record<string, { label: string; dot: string; pill: string }> = {
    pending: { label: "Pending", dot: "bg-yellow-400", pill: "bg-yellow-500/10 text-yellow-400 border-yellow-500/25" },
    preparing: { label: "Preparing", dot: "bg-blue-400", pill: "bg-blue-500/10   text-blue-400   border-blue-500/25" },
    delivered: { label: "Delivered", dot: "bg-green-400", pill: "bg-green-500/10  text-green-400  border-green-500/25" },
    cancelled: { label: "Cancelled", dot: "bg-red-400", pill: "bg-red-500/10    text-red-400    border-red-500/25" },
};

const PAYMENT_COLOR: Record<string, string> = {
    unpaid: "text-yellow-400",
    paid: "text-green-400",
    refunded: "text-red-400",
};

export default function OrderCard({ order }: { order: IOrderClient }) {
    const [expanded, setExpanded] = useState(false);

    const status = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.pending;

    const formattedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
        year: "numeric", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
    });

    return (
        <div className="relative bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden
                        hover:border-primary/20 transition-colors duration-300 group">

            {/* Top accent bar — colored by status */}
            <div className={`h-[2px] w-full ${status.dot.replace("bg-", "bg-")}`}
                style={{
                    background: order.status === "delivered" ? "#4ade80"
                        : order.status === "preparing" ? "#60a5fa"
                            : order.status === "cancelled" ? "#f87171"
                                : "#facc15"
                }}
            />

            {/* ── Header ── */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-left px-5 pt-4 pb-5
                           hover:bg-white/2 transition-colors duration-200"
            >
                <div className="flex items-start justify-between gap-4">

                    {/* Left */}
                    <div className="flex items-start gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20
                                        flex items-center justify-center shrink-0 mt-0.5">
                            <FiPackage className="w-4 h-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-mono text-neutral-500 mb-0.5">
                                #{order._id.slice(-8).toUpperCase()}
                            </p>
                            <p className="text-sm font-semibold text-white truncate">
                                {order.items.length} {order.items.length === 1 ? "item" : "items"}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1.5">
                                <FiClock className="w-3 h-3 text-neutral-600 shrink-0" />
                                <span className="text-[11px] text-neutral-500">{formattedDate}</span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-1">
                                <FiMapPin className="w-3 h-3 text-neutral-600 shrink-0" />
                                <span className="text-[11px] text-neutral-500 truncate max-w-[180px]">
                                    {order.address}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full
                                          border capitalize ${status.pill}`}>
                            {status.label}
                        </span>
                        <p className="text-lg font-black text-primary leading-none"
                            style={{ fontFamily: "'Oswald', sans-serif" }}>
                            Rs. {order.total.toLocaleString()}
                        </p>
                        <p className={`text-[11px] capitalize ${PAYMENT_COLOR[order.paymentStatus]}`}>
                            {order.paymentMethod === "cod" ? "Cash on delivery" : "Card"}
                            {" · "}{order.paymentStatus}
                        </p>
                    </div>
                </div>

                {/* Expand hint */}
                <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5">
                    <span className="text-[11px] text-neutral-600 uppercase tracking-widest">
                        {expanded ? "Hide items" : "View items"}
                    </span>
                    <motion.div
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <FiChevronDown className="w-3.5 h-3.5 text-neutral-600" />
                    </motion.div>
                </div>
            </button>

            {/* ── Expandable items ── */}
            <AnimatePresence initial={false}>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 space-y-3 border-t border-white/5 pt-4">

                            {order.items.map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    {/* Image */}
                                    <div className="relative w-12 h-12 rounded-xl overflow-hidden
                                                    bg-neutral-800 shrink-0">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            sizes="48px"
                                        />
                                    </div>
                                    {/* Name + price */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-white truncate">
                                            {item.name}
                                        </p>
                                        <p className="text-xs text-neutral-500 mt-0.5">
                                            Rs. {item.price.toLocaleString()} × {item.qty}
                                        </p>
                                    </div>
                                    {/* Line total */}
                                    <p className="text-sm font-bold text-primary shrink-0">
                                        Rs. {(item.price * item.qty).toLocaleString()}
                                    </p>
                                </div>
                            ))}

                            {/* Totals */}
                            <div className="border-t border-white/5 pt-3 space-y-1.5">
                                <div className="flex justify-between text-xs text-neutral-500">
                                    <span>Delivery fee</span>
                                    <span>
                                        {order.deliveryFee === 0
                                            ? "Free"
                                            : `Rs. ${order.deliveryFee.toLocaleString()}`}
                                    </span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="text-sm font-semibold text-white">Total</span>
                                    <span className="text-lg font-black text-primary"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}>
                                        Rs. {order.total.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom hover glow */}
            <div className="absolute inset-x-0 bottom-0 h-px
                            bg-linear-to-r from-transparent via-primary/40 to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
    );
}