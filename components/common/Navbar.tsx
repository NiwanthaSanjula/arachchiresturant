"use client"

import clsx from "clsx";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation"
import { useState } from "react";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { MdOutlineLogout } from "react-icons/md";
import { IoClose, IoMenu } from "react-icons/io5";
import { useCartStore } from "@/store/cartStore";

export default function Navbar({ children }: { children: React.ReactNode }) {

    const pathname = usePathname(); // Current URL path
    const { data: session } = useSession(); // Auth session ( null if not logged in )
    const [mobileOpen, setMobileOpen] = useState(false);

    // Get cart item count from zustand store
    const itemCount = useCartStore((state) =>
        state.items.reduce((sum, item) => sum + item.qty, 0)
    )



    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Menu", href: "/menu" },
        { label: "Gallery", href: "/gallery" },
        { label: "Reservations", href: "/reservations" },

    ]

    return (

        <header className="fixed top-0 left-0 right-0 z-40 bg-white/15 backdrop-blur-md border-b border-white/25">

            {children}

            {/* Glassmorphism container */}
            <nav className="max-w-7xl mx-auto flex items-center justify-between py-2 px-6">

                {/** ____ Logo ____ */}
                <Link
                    href="/"
                >
                    <Image
                        src="/logoV1.jpg"
                        alt="logoV1"
                        width={75}
                        height={75}
                    />

                </Link>

                {/** ____ Links ____ */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                "px-4  text-sm font-medium transition-colors uppercase",
                                pathname === link.href
                                    ? "text-primary border-b-2 border-primary"
                                    : "text-neutral-400 hover:text-neutral-200"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* ___ Admind dashboard link to admin___ */}
                    {session?.user?.role === "admin" && (
                        <Link
                            href="/dashboard"
                            className={clsx(
                                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                                pathname.startsWith("/dashboard")
                                    ? "bg-orange-500 text-white"
                                    : "text-gray-300 hover:text-white hover:bg-gray-700/50"
                            )}
                        >
                            Dashboard
                        </Link>
                    )}
                </div>

                {/* ___ Right Side: Cart + Auth___ */}
                <div className="hidden md:flex items-center gap-8">
                    {/* Cart icon with item count badge */}
                    <Link
                        href="/cart"
                        className="relative p-2 text-gray-300 hover:text-primary transition-colors"
                    >
                        <FaShoppingCart className="w-6 h-6" />

                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-3 bg-primary text-neutral-800 text-sm font-bold px-0.5 rounded flex items-center justify-center">
                                {itemCount > 99 ? "99+" : itemCount}
                            </span>
                        )
                        }

                    </Link>

                    {/* Auth section — changes based on login state */}
                    {session ? (
                        // Logged in: show user name and sign out button
                        <div className="flex items-center gap-6">
                            <Link
                                href="/profile"
                                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
                            >
                                {/* Show avatar or fallback icon */}
                                {session.user.image ? (
                                    <div className="relative w-8 h-8">
                                        <Image
                                            src={session.user.image}
                                            alt={session.user.name || "User"}
                                            fill
                                            className="rounded-full object-cover border border-gray-600"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                                        <FaUser className="w-3 h-3 text-white" />
                                    </div>
                                )}

                            </Link>
                            <button
                                onClick={() => signOut({ callbackUrl: "/" })}
                                className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition-colors"
                            >
                                <MdOutlineLogout className="w-4 h-4" />
                                Sign out
                            </button>
                        </div>
                    ) : (
                        // Not logged in: show login and register buttons
                        <div className="flex items-center gap-2">
                            <Link
                                href="/login"
                                className="px-4 py-2 text-sm font-medium text-neutral-800 hover:text-neutral-800 transition-colors bg-primary hover:bg-primary/80 rounded-md"
                            >
                                Sign in
                            </Link>

                        </div>
                    )}
                </div>

                {/*___Mobile: Cart + Hamburger___*/}
                <div className="flex md:hidden items-center gap-2">
                    <Link
                        href="/cart"
                        className="relative p-2 text-gray-300 hover:text-primary transition-colors"
                    >
                        <FaShoppingCart className="w-6 h-6" />

                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-3 bg-primary text-neutral-800 text-sm font-bold px-0.5 rounded flex items-center justify-center">
                                {itemCount > 99 ? "99+" : itemCount}
                            </span>
                        )
                        }

                    </Link>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="p-2 text-gray-300 hover:text-white"
                    >
                        {mobileOpen ? <IoClose className="w-6 h-6" /> : <IoMenu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>
        </header >
    )
}