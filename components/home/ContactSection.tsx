"use client";

import { motion } from "framer-motion";
import {
    FiMapPin, FiPhone, FiMail, FiClock,
    FiInstagram, FiFacebook,
} from "react-icons/fi";

// ── Contact data — update these with real values ──────────────────
const CONTACT = {
    address: "123 Galle Road, Colombo 03, Western Province, Sri Lanka",
    phone: "+94 11 234 5678",
    email: "hello@arachchirestaurant.lk",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798511757!2d79.8485!3d6.9147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25940!2sColombo!5e0!3m2!1sen!2slk!4v1710000000000",
    social: {
        instagram: "https://instagram.com/arachchirestaurant",
        facebook: "https://facebook.com/arachchirestaurant",
    },
};

const HOURS = [
    { day: "Monday – Friday", time: "11:00 AM – 10:00 PM" },
    { day: "Saturday", time: "10:00 AM – 11:00 PM" },
    { day: "Sunday", time: "10:00 AM – 10:00 PM" },
];

const INFO_ITEMS = [
    {
        icon: <FiMapPin className="w-4 h-4 shrink-0" />,
        label: "Address",
        value: CONTACT.address,
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`,
    },
    {
        icon: <FiPhone className="w-4 h-4 shrink-0" />,
        label: "Phone",
        value: CONTACT.phone,
        href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    },
    {
        icon: <FiMail className="w-4 h-4 shrink-0" />,
        label: "Email",
        value: CONTACT.email,
        href: `mailto:${CONTACT.email}`,
    },
];

export default function ContactSection() {
    return (
        <section
            id="contact"
            className="relative w-full self-stretch bg-neutral-950 py-16 md:py-24 px-4 sm:px-6 overflow-hidden"
        >
            {/* Grain overlay */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />

            {/* Ghost heading */}
            <div className="pointer-events-none absolute -top-4 left-0 right-0 z-0 flex justify-center overflow-hidden">
                <span
                    className="select-none whitespace-nowrap text-[18vw] lg:text-[14vw] font-black uppercase leading-none tracking-tighter text-white/3"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    FIND US
                </span>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-14"
                >
                    <div>
                        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-3">
                            <span className="h-px w-8 bg-primary inline-block" />
                            Get In Touch
                        </p>
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] text-white"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Visit Us <br />
                            <span className="text-primary italic">Anytime</span>
                        </h2>
                    </div>
                    <p className="text-neutral-500 text-sm leading-relaxed max-w-xs sm:text-right">
                        We'd love to have you. Walk in, call ahead, or order online.
                    </p>
                </motion.div>

                {/* ── Two column layout ── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* ── Left: info panel ── */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 flex flex-col gap-4"
                    >
                        {/* Contact info cards */}
                        {INFO_ITEMS.map((item, i) => (
                            <a
                                key={i}
                                href={item.href}
                                target={item.label === "Address" ? "_blank" : undefined}
                                rel="noopener noreferrer"
                                className="flex items-start gap-4 p-4 bg-neutral-900 border border-white/5 hover:border-primary/30 rounded-2xl transition-colors duration-200 group"
                            >
                                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-black transition-colors duration-200">
                                    {item.icon}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[9px] text-neutral-600 uppercase tracking-widest mb-0.5">
                                        {item.label}
                                    </p>
                                    <p className="text-white text-sm font-medium leading-snug wrap-break-word">
                                        {item.value}
                                    </p>
                                </div>
                            </a>
                        ))}

                        {/* Opening hours */}
                        <div className="p-4 bg-neutral-900 border border-white/5 rounded-2xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                                    <FiClock className="w-4 h-4" />
                                </div>
                                <p className="text-[9px] text-neutral-600 uppercase tracking-widest">
                                    Opening Hours
                                </p>
                            </div>
                            <div className="space-y-2.5">
                                {HOURS.map((h, i) => (
                                    <div key={i} className="flex items-center justify-between gap-4">
                                        <span className="text-neutral-500 text-xs">{h.day}</span>
                                        <span className="text-white text-xs font-semibold">{h.time}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-green-400 text-xs font-semibold uppercase tracking-widest">
                                    Open Now
                                </span>
                            </div>
                        </div>

                        {/* Social links */}
                        <div className="p-4 bg-neutral-900 border border-white/5 rounded-2xl">
                            <p className="text-[9px] text-neutral-600 uppercase tracking-widest mb-4">
                                Follow Us
                            </p>
                            <div className="flex items-center gap-3">
                                <a
                                    href={CONTACT.social.instagram}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-primary/10 border border-white/5 hover:border-primary/30 rounded-xl text-neutral-400 hover:text-primary text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
                                >
                                    <FiInstagram className="w-4 h-4" />
                                    Instagram
                                </a>
                                <a
                                    href={CONTACT.social.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-primary/10 border border-white/5 hover:border-primary/30 rounded-xl text-neutral-400 hover:text-primary text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
                                >
                                    <FiFacebook className="w-4 h-4" />
                                    Facebook
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── Right: Google Map ── */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="lg:col-span-3 relative min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden border border-white/5"
                    >
                        <iframe
                            src={CONTACT.mapEmbed}
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: "400px" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
                            title="Arachchi Restaurant Location"
                        />

                        <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                            <div className="bg-neutral-900/90 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 inline-flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                                <div>
                                    <p
                                        className="text-white font-black uppercase text-sm leading-none"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        Arachchi Restaurant
                                    </p>
                                    <p className="text-neutral-500 text-[10px] mt-0.5">
                                        {CONTACT.address}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}