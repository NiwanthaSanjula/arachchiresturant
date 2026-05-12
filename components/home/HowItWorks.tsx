// components/home/HowItWorks.tsx
// 3-step process section. Static content, client for animations.

"use client";

import { motion } from "framer-motion";
import { MdOutlineRestaurantMenu, MdOutlineShoppingCart, MdOutlineDeliveryDining } from "react-icons/md";
import Link from "next/link";

const steps = [
    {
        number: "01",
        icon: <MdOutlineRestaurantMenu size={28} />,
        title: "Browse Menu",
        desc: "Explore our curated menu of handcrafted dishes. Filter by category, search by name, or let the chef&apos;s specials guide you.",
        color: "bg-primary/10 text-primary border-primary/20",
    },
    {
        number: "02",
        icon: <MdOutlineShoppingCart size={28} />,
        title: "Place Your Order",
        desc: "Add items to your cart, choose your delivery address, and pay securely online or opt for cash on delivery.",
        color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    },
    {
        number: "03",
        icon: <MdOutlineDeliveryDining size={28} />,
        title: "Fast Delivery",
        desc: "Sit back and relax. Your order is freshly prepared and delivered hot to your door — usually under 30 minutes.",
        color: "bg-green-500/10 text-green-400 border-green-500/20",
    },
];

export default function HowItWorks() {
    return (
        <section className="relative w-full self-stretch bg-neutral-950 py-16 md:py-24 px-4 sm:px-6 overflow-hidden">

            {/* Ambient glow */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2
        -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />

            {/* Ghost heading */}
            <div className="pointer-events-none absolute -top-4 left-0 right-0 z-0
        flex justify-center overflow-hidden">
                <span
                    className="select-none whitespace-nowrap text-[18vw] lg:text-[14vw]
            font-black uppercase leading-none tracking-tighter text-white/3"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    HOW IT WORKS
                </span>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-16"
                >
                    <p className="flex items-center justify-center gap-3 text-[10px] uppercase
            tracking-[0.4em] text-primary font-semibold mb-3">
                        <span className="h-px w-8 bg-primary inline-block" />
                        Simple Process
                        <span className="h-px w-8 bg-primary inline-block" />
                    </p>
                    <h2
                        className="text-4xl sm:text-5xl md:text-6xl font-black uppercase
              leading-[0.95] text-white"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Order in <span className="text-primary italic">3 Easy</span> Steps
                    </h2>
                </motion.div>

                {/* ── Steps ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative">

                    {/* Connecting line — desktop only */}
                    <div className="hidden md:block absolute top-12 left-[calc(16.67%+1rem)]
            right-[calc(16.67%+1rem)] h-px bg-white/5 z-0" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                            viewport={{ once: true }}
                            className="relative z-10 flex flex-col items-center text-center
                md:items-start md:text-left group"
                        >
                            {/* Icon circle */}
                            <div className={`relative w-20 h-20 rounded-2xl border flex items-center
                justify-center mb-6 transition-transform duration-300
                group-hover:-translate-y-1 ${step.color}`}>
                                {step.icon}
                                {/* Step number — top right corner */}
                                <span
                                    className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full
                    bg-neutral-900 border border-white/10 flex items-center justify-center
                    text-[9px] font-black text-neutral-500"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {step.number}
                                </span>
                            </div>

                            <h3
                                className="text-white font-black uppercase text-2xl mb-3"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                {step.title}
                            </h3>

                            <p className="text-neutral-500 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* ── CTA ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-12 md:mt-16"
                >
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-3 bg-primary hover:bg-white
              text-black font-black uppercase tracking-wider text-sm
              px-8 py-4 rounded-2xl transition-colors duration-200"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        <MdOutlineRestaurantMenu className="w-5 h-5" />
                        Start Ordering
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}