"use client";

// Single order card with expandable items list.
// Clicking the card header toggles the items accordion.

import { useState } from "react";
import Image from "next/image";
import { FiChevronDown, FiChevronUp, FiPackage } from "react-icons/fi";
import { IOrderClient } from "@/types/order";

// Maps status strings to badge colors
const STATUS_STYLES: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    preparing: "bg-blue-500/10   text-blue-400   border-blue-500/30",
    delivered: "bg-green-500/10  text-green-400  border-green-500/30",
    cancelled: "bg-red-500/10    text-red-400    border-red-500/30",
};

const PAYMENT_STYLES: Record<string, string> = {
    unpaid: "text-yellow-400",
    paid: "text-green-400",
    refunded: "text-red-400",
};

export default function OrderCard({ order }: { order: IOrderClient }) {
    const [expanded, setExpanded] = useState(false);

    const formattedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-2xl overflow-hidden">

            {/* ── Order header — always visible, clickable to expand ── */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full text-left p-5 hover:bg-neutral-700/30 transition-colors"
            >
                <div className="flex flex-wrap items-start justify-between gap-3">
                    {/* Left: icon + order info */}
                    <div className="flex items-start gap-3">
                        <FiPackage className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <div>
                            <p className="text-xs text-neutral-500 font-mono">
                                #{order._id.slice(-8).toUpperCase()}
                            </p>
                            <p className="text-sm text-neutral-400 mt-0.5">{formattedDate}</p>
                            <p className="text-xs text-neutral-500 mt-1">{order.address}</p>
                        </div>
                    </div>

                    {/* Right: status + total + expand icon */}
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            {/* Status badge */}
                            <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full 
                border capitalize ${STATUS_STYLES[order.status]}`}>
                                {order.status}
                            </span>
                            {/* Payment status */}
                            <p className={`text-xs mt-1 capitalize ${PAYMENT_STYLES[order.paymentStatus]}`}>
                                {order.paymentMethod === "cod" ? "Cash on delivery" : "Card"} ·{" "}
                                {order.paymentStatus}
                            </p>
                            {/* Total */}
                            <p className="font-bold text-primary mt-1">${order.total.toFixed(2)}</p>
                        </div>
                        {expanded
                            ? <FiChevronUp className="w-5 h-5 text-neutral-400 shrink-0" />
                            : <FiChevronDown className="w-5 h-5 text-neutral-400 shrink-0" />
                        }
                    </div>
                </div>
            </button>

            {/* ── Expandable items list ── */}
            {expanded && (
                <div className="border-t border-neutral-700/50 p-5 space-y-4">
                    <p className="text-sm font-medium text-neutral-400">
                        {order.items.length} {order.items.length === 1 ? "item" : "items"}
                    </p>
                    {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                            {/* Item image */}
                            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-neutral-700 shrink-0">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                    sizes="56px"
                                />
                            </div>
                            {/* Item details */}
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm truncate">{item.name}</p>
                                <p className="text-xs text-neutral-400 mt-0.5">
                                    ${item.price.toFixed(2)} × {item.qty}
                                </p>
                            </div>
                            {/* Line total */}
                            <p className="font-semibold text-sm shrink-0">
                                ${(item.price * item.qty).toFixed(2)}
                            </p>
                        </div>
                    ))}

                    {/* Price breakdown */}
                    <div className="border-t border-neutral-700/50 pt-3 space-y-1.5">
                        <div className="flex justify-between text-sm text-neutral-400">
                            <span>Delivery</span>
                            <span>
                                {order.deliveryFee === 0
                                    ? "Free"
                                    : `$${order.deliveryFee.toFixed(2)}`}
                            </span>
                        </div>
                        <div className="flex justify-between font-bold">
                            <span>Total</span>
                            <span className="text-primary">${order.total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}