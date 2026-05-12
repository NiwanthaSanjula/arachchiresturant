"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MdDashboard, MdRestaurantMenu, MdShoppingBag,
    MdPeople, MdStar, MdLogout, MdMenu, MdClose,
} from "react-icons/md";
import { FiChevronRight } from "react-icons/fi";
import clsx from "clsx";
import Image from "next/image";

const NAV_ITEMS = [
    { href: "/dashboard", label: "Overview", icon: MdDashboard },
    { href: "/dashboard/orders", label: "Orders", icon: MdShoppingBag },
    { href: "/dashboard/products", label: "Products", icon: MdRestaurantMenu },
    { href: "/dashboard/users", label: "Users", icon: MdPeople },
    { href: "/dashboard/reviews", label: "Reviews", icon: MdStar },
];

function NavLinks({ onClose }: { onClose?: () => void }) {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-1 flex-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }, i) => {
                const isActive = href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(href);

                return (
                    <motion.div
                        key={href}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.05 }}
                    >
                        <Link
                            href={href}
                            onClick={onClose}
                            className={clsx(
                                "relative flex items-center justify-between px-3 py-2.5 rounded-xl",
                                "text-sm font-medium transition-all duration-200 group",
                                isActive
                                    ? "bg-primary text-black"
                                    : "text-neutral-500 hover:bg-neutral-800 hover:text-white"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <Icon className="w-4 h-4 shrink-0" />
                                <span
                                    className="font-black uppercase tracking-wide text-sm"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {label}
                                </span>
                            </div>
                            <FiChevronRight
                                className={clsx(
                                    "w-3.5 h-3.5 transition-all duration-200",
                                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                                )}
                            />
                        </Link>
                    </motion.div>
                );
            })}
        </nav>
    );
}

export default function Sidebar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* ── Desktop sidebar ── */}
            <aside className="hidden md:flex fixed left-0 top-0 h-full w-60
                              bg-neutral-900 border-r border-white/5 flex-col z-40">

                {/* Brand */}
                <Link
                    href="/"
                >
                    <div className="flex flex-col px-5 py-6 space-y-2 border-b border-white/5">
                        {/* Primary logo remains the focus */}
                        <Image
                            src="/logov1.jpg"
                            alt="Logo"
                            width={100}
                            height={100}
                            priority
                        />
                        {/* Refined gap after title for cleaner separation */}
                        <p className="text-xs text-primary uppercase tracking-[0.4em]">
                            Admin Panel
                        </p>
                    </div>
                </Link>

                {/* Nav */}
                <div className="flex-1 px-3 py-4 overflow-y-auto">
                    <p className="text-xs text-neutral-700 uppercase tracking-[0.35em] px-3 mb-3">
                        Navigation
                    </p>
                    <NavLinks />
                </div>

                {/* Footer */}
                <div className="px-3 py-4 border-t border-white/5">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                                   text-neutral-500 hover:bg-red-500/10 hover:text-red-400
                                   transition-colors duration-200 group"
                    >
                        <MdLogout className="w-4 h-4" />
                        <span
                            className="text-xs font-black uppercase tracking-wide"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Sign Out
                        </span>
                    </button>
                </div>
            </aside>

            {/* ── Mobile top bar ── */}
            <div className="md:hidden fixed top-0 left-0 right-0 z-50
                            bg-neutral-900/95 backdrop-blur-md border-b border-white/5
                            px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <h2
                        className="text-base font-black text-white uppercase"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Dashboard
                    </h2>
                </div>
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="p-2 text-neutral-400 hover:text-white transition-colors"
                >
                    {mobileOpen ? <MdClose className="w-5 h-5" /> : <MdMenu className="w-5 h-5" />}
                </motion.button>
            </div>

            {/* ── Mobile drawer ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
                            onClick={() => setMobileOpen(false)}
                        />

                        {/* Drawer */}
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="md:hidden fixed left-0 top-0 h-full w-64 z-50
                                       bg-neutral-900 border-r border-white/5
                                       flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Drawer brand */}
                            <div className="px-5 pt-5 pb-4 border-b border-white/5">
                                <p className="text-[9px] text-neutral-600 uppercase tracking-[0.4em] mb-1">
                                    Admin Panel
                                </p>
                                <h2
                                    className="text-2xl font-black text-white uppercase"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    Arachchi
                                </h2>
                            </div>

                            <div className="flex-1 px-3 py-4">
                                <NavLinks onClose={() => setMobileOpen(false)} />
                            </div>

                            <div className="px-3 py-4 border-t border-white/5">
                                <button
                                    onClick={() => { setMobileOpen(false); signOut({ callbackUrl: "/" }); }}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                                               text-neutral-500 hover:bg-red-500/10 hover:text-red-400
                                               transition-colors duration-200"
                                >
                                    <MdLogout className="w-4 h-4" />
                                    <span
                                        className="text-xs font-black uppercase tracking-wide"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        Sign Out
                                    </span>
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Mobile spacer */}
            <div className="md:hidden h-14" />
        </>
    );
}