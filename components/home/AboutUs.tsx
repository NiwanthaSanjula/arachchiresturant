"use client"

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MdOutlineRestaurantMenu, MdOutlineVerified, MdOutlineStar } from 'react-icons/md'
import Image from 'next/image'

const stats = [
    { value: "15+", label: "Years of Craft" },
    { value: "200+", label: "Signature Dishes" },
    { value: "50k+", label: "Happy Guests" },
    { value: "12", label: "Chef Masters" },
]

const pillars = [
    {
        icon: <MdOutlineVerified size={20} />,
        title: "Farm-to-Table",
        desc: "Every ingredient traced to its origin. No shortcuts, ever.",
    },
    {
        icon: <MdOutlineRestaurantMenu size={20} />,
        title: "Master Chefs",
        desc: "Our kitchen is led by award-winning culinary artists.",
    },
    {
        icon: <MdOutlineStar size={20} />,
        title: "Timeless Recipes",
        desc: "Rooted in tradition, elevated with modern technique.",
    },
]

export default function AboutUs() {
    const sectionRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    })

    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    const tomatoX = useTransform(scrollYProgress, [0, 0.5, 1], [400, 0, -400]);
    const tomatoY = useTransform(scrollYProgress, [0, 1, 2], [-200, 500, 1000]);
    const tomatoRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);


    return (
        /*
         * w-full + self-stretch: counters the parent <main>'s `items-center`
         * which would otherwise squeeze this section narrower than the viewport.
         */
        <section
            ref={sectionRef}
            className="relative w-full self-stretch bg-neutral-950 overflow-hidden py-14 md:py-24 px-4 sm:px-6"
        >

            <motion.div
                style={{
                    x: tomatoX,
                    y: tomatoY,
                    rotate: tomatoRotate,
                }}
                className="absolute hidden md:block right-0 z-0 w-[250px] h-[250px] pointer-events-none"
            >
                <Image
                    src="/roundedTomato.png"
                    alt="clipArt1"
                    fill
                    aria-hidden="true"
                    className="object-contain opacity-50"
                />
            </motion.div>
            {/* Grain overlay */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "180px",
                }}
            />

            {/* Ghost heading */}
            <motion.div
                style={{ y: bgY }}
                className="pointer-events-none absolute -top-4 md:-top-8 left-0 right-0 z-0 flex justify-center overflow-hidden"
            >
                <span
                    className="select-none whitespace-nowrap text-[18vw] lg:text-[14vw] font-black uppercase leading-none tracking-tighter text-white/3"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    OUR STORY
                </span>
            </motion.div>

            <div className="relative z-10 w-full max-w-7xl mx-auto">

                {/* ── Header ── */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="text-center lg:text-left"
                    >
                        <p className="mb-3 flex items-center justify-center lg:justify-start gap-3 text-[10px] md:text-xs uppercase tracking-[0.4em] text-primary font-semibold">
                            <span className="h-px w-8 bg-primary inline-block" />
                            Est. 2026
                        </p>
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.95] text-white"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Crafting <br />
                            <span className="text-primary italic">Culinary</span> <br />
                            Masterpieces
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="max-w-sm w-full mx-auto lg:mx-0 text-neutral-400 text-sm md:text-base leading-relaxed text-center lg:text-left"
                    >
                        What started as a small family kitchen in the heart of the city
                        has grown into a haven for food lovers. Great food is passion,
                        fresh ingredients, and memories shared around the table.
                    </motion.p>
                </div>

                {/* ── Main grid ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">

                    {/* Tall main image
                        — aspect-ratio on mobile so it never grows beyond its natural proportion,
                          overridden to a fixed min-height on lg+ via the inline class hack below */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="lg:col-span-5 relative w-full rounded-2xl overflow-hidden aspect-4/3 lg:aspect-auto lg:min-h-[560px]"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                            alt="Our Kitchen"
                            fill
                            priority
                            className="object-cover opacity-80"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Tells Next.js which size to serve based on screen
                        />

                        <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 z-10">
                            <div className="backdrop-blur-md bg-black/40 border border-white/10 rounded-xl px-4 py-3 md:px-5 md:py-4">
                                <p className="text-[10px] text-neutral-400 uppercase tracking-widest mb-1">Our Kitchen</p>
                                <p className="text-white font-semibold text-xs md:text-sm">Where every dish tells a story</p>
                            </div>
                        </div>

                        <div className="absolute top-4 right-4 z-10 w-8 h-8 md:w-10 md:h-10 rounded-full border border-primary/40 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                    </motion.div>

                    {/* Right column */}
                    <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6">

                        {/* Secondary image + amber stat card
                            — always 2 columns, square aspect ratio so both cells are equal */}
                        <div className="grid grid-cols-2 gap-4 sm:gap-6">

                            <motion.div
                                initial={{ opacity: 0, scale: 0.92 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="relative w-full rounded-2xl overflow-hidden aspect-square"
                            >
                                <Image
                                    src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80"
                                    alt="Fresh Ingredients"
                                    fill
                                    className="object-cover opacity-80"
                                    sizes="(max-width: 768px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                                <p className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 text-[9px] sm:text-[10px] text-white/70 uppercase tracking-widest">
                                    Fresh Ingredients
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.92 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                                viewport={{ once: true }}
                                className="relative w-full bg-primary rounded-2xl flex items-center justify-center overflow-hidden aspect-square"
                            >
                                {/* Concentric rings — percentage-based so they scale with card size */}
                                {[28, 50, 72].map((pct) => (
                                    <div
                                        key={pct}
                                        className="absolute rounded-full border border-black/10"
                                        style={{ width: `${pct}%`, height: `${pct}%` }}
                                    />
                                ))}

                                {/* Spinning text ring — 65% of card width */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                                    className="absolute w-[65%] h-[65%]"
                                >
                                    <svg viewBox="0 0 144 144" className="w-full h-full">
                                        <defs>
                                            <path id="circle-path" d="M 72,72 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0" />
                                        </defs>
                                        <text fontSize="10" fontWeight="bold" letterSpacing="3" fill="rgba(0,0,0,0.25)">
                                            <textPath href="#circle-path">PREMIUM QUALITY • EST. 2026 •&nbsp;</textPath>
                                        </text>
                                    </svg>
                                </motion.div>

                                <div className="relative z-10 text-center">
                                    <p
                                        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-black leading-none"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        15+
                                    </p>
                                    <p className="text-black/60 text-[8px] sm:text-[10px] font-semibold uppercase tracking-widest mt-1">
                                        Years of Craft
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Pillars — 1 col on mobile, 3 col on sm+ */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                            {pillars.map((pillar, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 * i, ease: "easeOut" }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                                    className="group bg-neutral-900 hover:bg-neutral-800 border border-white/5 hover:border-primary/30 rounded-2xl p-4 sm:p-5 transition-colors duration-300 cursor-default"
                                >
                                    <div className="mb-3 w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center text-primary transition-colors duration-300">
                                        {pillar.icon}
                                    </div>
                                    <h4 className="text-white font-bold text-xs sm:text-sm mb-1">{pillar.title}</h4>
                                    <p className="text-neutral-500 text-[10px] sm:text-xs leading-relaxed">{pillar.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Stats strip — always 4 columns, text scales down on mobile */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="bg-neutral-900 border border-white/5 rounded-2xl py-4 sm:py-5 grid grid-cols-4"
                        >
                            {stats.map((stat, i) => (
                                <div
                                    key={i}
                                    className={`flex flex-col items-center justify-center px-1 sm:px-4 ${i > 0 ? "border-l border-white/5" : ""}`}
                                >
                                    <span
                                        className="text-lg sm:text-2xl md:text-3xl font-black text-primary leading-none"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        {stat.value}
                                    </span>
                                    <span className="text-neutral-500 text-[8px] sm:text-[10px] uppercase tracking-wide mt-1 text-center leading-tight">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Marquee */}
                {/*<div className="mt-12 md:mt-20 relative overflow-hidden border-y border-white/5 py-4">
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="flex whitespace-nowrap gap-8 md:gap-12 text-neutral-700 uppercase text-[9px] sm:text-[10px] md:text-xs tracking-[0.3em] font-semibold"
                    >
                        {Array.from({ length: 12 }).map((_, i) => (
                            <span key={i} className="flex items-center gap-8 md:gap-12">
                                <span>Farm to Table</span>
                                <span className="text-primary opacity-60">✦</span>
                                <span>Handcrafted with Love</span>
                                <span className="text-primary opacity-60">✦</span>
                                <span>Seasonal &amp; Fresh</span>
                                <span className="text-primary opacity-60">✦</span>
                            </span>
                        ))}
                    </motion.div>
                </div>*/}

            </div>
        </section>
    )
}