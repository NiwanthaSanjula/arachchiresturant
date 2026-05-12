"use client"

import clsx from "clsx";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { MdOutlineLogout } from "react-icons/md";
import { IoClose, IoMenu } from "react-icons/io5";
import { FiArrowRight } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import { AnimatePresence, motion } from "framer-motion";


interface NavLink {
    label: string;
    href: string;
    isSpecial?: boolean; // The '?' makes it optional
}

const navLinks: NavLink[] = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reservations", href: "/reservations" },
];

export default function Navbar({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { data: session } = useSession();
    const [mobileOpen, setMobileOpen] = useState(false);

    const itemCount = useCartStore((state) =>
        state.items.reduce((sum, item) => sum + item.qty, 0)
    );

    const allLinks = [
        ...navLinks,
        ...(session?.user?.role === "admin" ? [{ label: "Dashboard", href: "/dashboard", isSpecial: true }] : []),
    ];

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-40 bg-neutral-950/80 backdrop-blur-md border-b border-white/8">
                {children}

                <nav className="max-w-7xl mx-auto flex items-center justify-between py-2 px-4 sm:px-6">

                    {/* Logo */}
                    <Link href="/" onClick={() => setMobileOpen(false)}>
                        <Image src="/logoV1.jpg" alt="Arachchi" width={70} height={70} />
                    </Link>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-1">
                        {allLinks.map((link) => {
                            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={clsx(
                                        "px-4 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors",
                                        // Default logic
                                        active ? "text-primary border-b-2 border-primary" : "text-neutral-400 hover:text-white",
                                        // Specific Dashboard style (e.g., a subtle glow or different color)
                                        link.isSpecial && !active && "bg-primary/15 text-primary border border-primary/40 rounded-lg"
                                    )}
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop right side */}
                    <div className="hidden md:flex items-center gap-6">
                        {/* Cart */}
                        <Link href="/cart" className="relative p-2 text-neutral-400 hover:text-primary transition-colors">
                            <FaShoppingCart className="w-5 h-5" />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-primary text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                                    {itemCount > 99 ? "99+" : itemCount}
                                </span>
                            )}
                        </Link>

                        {session ? (
                            <div className="flex items-center gap-4">
                                <Link href="/profile" className="flex items-center gap-2 group">
                                    {session.user.image ? (
                                        <div className="relative w-8 h-8 rounded-xl overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors">
                                            <Image src={session.user.image} alt={session.user.name || ""} fill className="object-cover" />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-xl bg-neutral-800 border border-white/10 flex items-center justify-center group-hover:border-primary/40 transition-colors">
                                            <FaUser className="w-3.5 h-3.5 text-neutral-400" />
                                        </div>
                                    )}
                                </Link>
                                <button
                                    onClick={() => signOut({ callbackUrl: "/" })}
                                    className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-red-400 transition-colors uppercase tracking-widest font-semibold"
                                >
                                    <MdOutlineLogout className="w-3.5 h-3.5" />
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="px-5 py-2 bg-primary hover:bg-white text-black text-xs font-black
                                           uppercase tracking-widest rounded-xl transition-colors duration-200"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                Sign In
                            </Link>
                        )}
                    </div>

                    {/* Mobile: cart + hamburger */}
                    <div className="flex md:hidden items-center gap-1">
                        <Link href="/cart" className="relative p-2 text-neutral-400 hover:text-primary transition-colors">
                            <FaShoppingCart className="w-5 h-5" />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                                    {itemCount > 9 ? "9+" : itemCount}
                                </span>
                            )}
                        </Link>
                        <motion.button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-neutral-400 hover:text-white transition-colors"
                        >
                            {mobileOpen
                                ? <IoClose className="w-6 h-6" />
                                : <IoMenu className="w-6 h-6" />
                            }
                        </motion.button>
                    </div>
                </nav>
            </header>

            {/* ── Full-screen mobile overlay ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-30 md:hidden bg-neutral-950 flex flex-col overflow-hidden"
                    >
                        {/* Grain texture */}
                        <div
                            className="pointer-events-none absolute inset-0 opacity-[0.04]"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                                backgroundSize: "160px",
                            }}
                        />

                        {/* Amber glow */}
                        <div className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 bg-primary/8 rounded-full blur-[80px]" />

                        {/* Ghost text */}
                        <div className="pointer-events-none absolute bottom-8 right-0 overflow-hidden">
                            <span
                                className="text-[28vw] font-black uppercase leading-none text-white/2.5 select-none"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                MENU
                            </span>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 flex flex-col h-full px-6 pt-28 pb-10">

                            {/* Nav links — staggered */}
                            <nav className="flex flex-col gap-1 flex-1">
                                {allLinks.map((link, i) => {
                                    const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                                    return (
                                        <motion.div
                                            key={link.href}
                                            initial={{ opacity: 0, x: -30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            transition={{ duration: 0.3, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setMobileOpen(false)}
                                                className={clsx(
                                                    "flex items-center justify-between py-4 border-b border-white/5",
                                                    "group transition-colors duration-200",
                                                    active ? "text-primary" : "text-neutral-300 hover:text-white"
                                                )}
                                            >
                                                <span
                                                    className="text-2xl font-black uppercase leading-none tracking-tight"
                                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                                >
                                                    {link.label}
                                                </span>
                                                <FiArrowRight
                                                    className={clsx(
                                                        "w-5 h-5 transition-all duration-200",
                                                        active
                                                            ? "text-primary"
                                                            : "text-neutral-700 group-hover:text-neutral-400 group-hover:translate-x-1"
                                                    )}
                                                />
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </nav>

                            {/* Bottom: user section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: allLinks.length * 0.06 + 0.1 }}
                                className="pt-6 border-t border-white/5"
                            >
                                {session ? (
                                    <div className="flex flex-col gap-3">
                                        {/* Avatar row */}
                                        <div className="flex items-center gap-3">
                                            {session.user.image ? (
                                                <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-white/10 shrink-0">
                                                    <Image src={session.user.image} alt="User" fill className="object-cover" />
                                                </div>
                                            ) : (
                                                <div className="w-10 h-10 rounded-xl bg-neutral-800 border border-white/10 flex items-center justify-center shrink-0">
                                                    <FaUser className="w-4 h-4 text-neutral-500" />
                                                </div>
                                            )}
                                            <div className="min-w-0">
                                                <p className="text-white font-black text-sm truncate" style={{ fontFamily: "'Oswald', sans-serif" }}>
                                                    {session.user.name}
                                                </p>
                                                <p className="text-neutral-600 text-xs truncate">{session.user.email}</p>
                                            </div>
                                        </div>

                                        {/* Action buttons */}
                                        <div className="grid grid-cols-2 gap-2">
                                            <Link
                                                href="/profile"
                                                onClick={() => setMobileOpen(false)}
                                                className="flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700
                                                           border border-white/8 text-white
                                                           py-3 rounded-xl text-xs font-black uppercase tracking-widest
                                                           transition-colors"
                                                style={{ fontFamily: "'Oswald', sans-serif" }}
                                            >
                                                <FaUser className="w-3.5 h-3.5 text-primary" />
                                                Profile
                                            </Link>
                                            <button
                                                onClick={() => { setMobileOpen(false); signOut({ callbackUrl: "/" }); }}
                                                className="flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20
                                                           border border-red-500/20 text-red-400
                                                           py-3 rounded-xl text-xs font-black uppercase tracking-widest
                                                           transition-colors"
                                                style={{ fontFamily: "'Oswald', sans-serif" }}
                                            >
                                                <MdOutlineLogout className="w-3.5 h-3.5" />
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href="/login"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-white
                                                   text-black font-black uppercase tracking-widest text-sm
                                                   py-4 rounded-2xl transition-colors duration-200"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        Sign In
                                        <FiArrowRight className="w-4 h-4" />
                                    </Link>
                                )}
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}