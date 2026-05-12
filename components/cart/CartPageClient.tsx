"use client";

// Splits into two columns on desktop:
//   Left  → cart items list
//   Right → address + payment + order summary

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";
import { IAddressClient } from "@/types/address";
import { FiShoppingCart, FiArrowRight } from "react-icons/fi";
import { MdOutlineRestaurantMenu } from "react-icons/md";

interface Props {
    savedAddresses: IAddressClient[];
}

export default function CartPageClient({ savedAddresses }: Props) {
    const items = useCartStore((state) => state.items);

    // ── Empty state ──
    if (items.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center justify-center py-28 text-center"
            >
                {/* Icon */}
                <div className="relative mb-8">
                    <div className="w-24 h-24 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center">
                        <FiShoppingCart className="w-10 h-10 text-neutral-600" />
                    </div>
                    {/* Ping ring */}
                    <span className="absolute inset-0 rounded-full border border-white/5 animate-ping opacity-30" />
                </div>

                <h2
                    className="text-3xl sm:text-4xl font-black uppercase text-white mb-3 leading-tight"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    Your cart is <span className="text-primary italic">empty</span>
                </h2>
                <p className="text-neutral-500 text-sm mb-10 max-w-xs leading-relaxed">
                    Looks like you haven&apos;t added anything yet. Head to the menu and find something delicious!
                </p>

                <Link
                    href="/menu"
                    className="inline-flex items-center gap-3 bg-primary hover:bg-white
                               text-black font-black uppercase tracking-wider text-sm
                               px-8 py-3.5 rounded-2xl transition-colors duration-200"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    <MdOutlineRestaurantMenu className="w-4 h-4" />
                    Browse Menu
                    <FiArrowRight className="w-4 h-4" />
                </Link>
            </motion.div>
        );
    }

    // ── Cart with items ──
    return (
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 items-start">

            {/* ── Left: Cart items ── */}
            <div className="lg:col-span-3 flex flex-col gap-4">

                {/* Item count header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <p className="text-neutral-400 text-xs uppercase tracking-widest">
                        <span
                            className="text-white font-black text-lg mr-1.5"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {items.length}
                        </span>
                        {items.length === 1 ? "item" : "items"} in your cart
                    </p>
                    <Link
                        href="/menu"
                        className="text-[10px] uppercase tracking-widest text-neutral-600
                                   hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                        <MdOutlineRestaurantMenu className="w-3 h-3" />
                        Add more
                    </Link>
                </div>

                {/* Items list with stagger */}
                <AnimatePresence initial={false}>
                    {items.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -16, height: 0, marginBottom: 0 }}
                            transition={{
                                duration: 0.35,
                                delay: i * 0.04,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {/*
                             * CartItem renders each row.
                             * Expected props: item: { id, name, price, image, quantity }
                             * Keep your existing CartItem component unchanged.
                             */}
                            <CartItem item={item} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* ── Right: Order summary ── */}
            <div className="lg:col-span-2">
                <div className="sticky top-28">
                    {/*
                     * OrderSummary handles address selection + payment.
                     * Keep your existing OrderSummary component unchanged.
                     */}
                    <OrderSummary savedAddresses={savedAddresses} />
                </div>
            </div>
        </div>
    );
}