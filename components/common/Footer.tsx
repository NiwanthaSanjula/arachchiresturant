// components/home/Footer.tsx

import Link from "next/link";
import Image from "next/image";
import { FiInstagram, FiFacebook, FiMail, FiPhone } from "react-icons/fi";

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Cart", href: "/cart" },
    { label: "My Orders", href: "/my-orders" },
    { label: "Profile", href: "/profile" },
];

const LEGAL_LINKS = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative w-full self-stretch bg-neutral-900 border-t border-white/5
      px-4 sm:px-6 pt-14 pb-8 overflow-hidden">

            {/* Grain */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* ── Top grid ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="relative w-10 h-10 rounded-xl overflow-hidden">
                                <Image
                                    src="/logoV1.jpg"
                                    alt="Arachchi Restaurant"
                                    fill
                                    className="object-contain"
                                    sizes="40px"
                                />
                            </div>
                            <div>
                                <p
                                    className="text-white font-black uppercase text-lg leading-none"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    Arachchi
                                </p>
                                <p className="text-primary text-[10px] uppercase tracking-widest">
                                    Restaurant
                                </p>
                            </div>
                        </div>
                        <p className="text-neutral-500 text-sm leading-relaxed max-w-xs mb-6">
                            Handcrafted meals made with fresh ingredients. Order online for fast
                            delivery or visit us in person.
                        </p>
                        {/* Social */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: <FiInstagram className="w-4 h-4" />, href: "#", label: "Instagram" },
                                { icon: <FiFacebook className="w-4 h-4" />, href: "#", label: "Facebook" },
                                { icon: <FiMail className="w-4 h-4" />, href: "mailto:hello@arachchi.lk", label: "Email" },
                                { icon: <FiPhone className="w-4 h-4" />, href: "tel:+94112345678", label: "Phone" },
                            ].map(({ icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-xl bg-neutral-800 border border-white/5
                    hover:bg-primary/10 hover:border-primary/30 hover:text-primary
                    text-neutral-500 flex items-center justify-center
                    transition-colors duration-200"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <p
                            className="text-white font-black uppercase text-sm tracking-widest mb-5"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Quick Links
                        </p>
                        <ul className="space-y-3">
                            {NAV_LINKS.map(({ label, href }) => (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        className="text-neutral-500 hover:text-primary text-sm
                      transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-neutral-700
                      group-hover:bg-primary transition-colors" />
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact column */}
                    <div>
                        <p
                            className="text-white font-black uppercase text-sm tracking-widest mb-5"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Contact
                        </p>
                        <div className="space-y-3">
                            <p className="text-neutral-500 text-sm leading-relaxed">
                                123 Galle Road<br />
                                Colombo 03<br />
                                Sri Lanka
                            </p>
                            <a href="tel:+94112345678"
                                className="block text-neutral-500 hover:text-primary text-sm transition-colors">
                                +94 11 234 5678
                            </a>
                            <a href="mailto:hello@arachchi.lk"
                                className="block text-neutral-500 hover:text-primary text-sm transition-colors">
                                hello@arachchi.lk
                            </a>

                            {/* Hours */}
                            <div className="pt-2">
                                <p className="text-[9px] text-neutral-700 uppercase tracking-widest mb-2">
                                    Hours
                                </p>
                                <p className="text-neutral-500 text-xs">Mon–Fri: 11am – 10pm</p>
                                <p className="text-neutral-500 text-xs">Sat–Sun: 10am – 11pm</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Divider ── */}
                <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row
          items-center justify-between gap-4">
                    <p className="text-neutral-700 text-xs uppercase tracking-widest">
                        © {year} Arachchi Restaurant. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        {LEGAL_LINKS.map(({ label, href }) => (
                            <Link
                                key={label}
                                href={href}
                                className="text-neutral-700 hover:text-neutral-500 text-xs
                  uppercase tracking-widest transition-colors"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}