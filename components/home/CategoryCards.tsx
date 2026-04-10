"use client"

import { motion, type Variants } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

// Replace these src values with your actual local images when ready.
// e.g. src: "/arachchiSpecial.jpg"
const categories = [
    {
        name: "Arachchi Special",
        value: "special",
        label: "Chef's Signature",
        src: "/kulla-2.jpg",
        // Featured hero card
        className: "col-span-2 row-span-2 md:col-span-2 md:row-span-2",
    },
    {
        name: "Rice / Noodles",
        value: "rice",
        label: "Comfort Bowls",
        src: "/riceCategory.jpg",
        className: "col-span-1 row-span-1",
    },
    {
        name: "Spaghetti",
        label: "Pasta & More",
        value: "spaghetti",
        src: "/spaghetti.jpg",
        className: "col-span-1 row-span-1",
    },
    {
        name: "Kottu",
        label: "Street Favourite",
        src: "/kottu.jpg",
        value: "kottu",
        // Tall card in the middle column
        className: "col-span-1 row-span-2",
    },
    {
        name: "Soup",
        label: "Warm & Hearty",
        src: "/soup.jpg",
        value: "soup",
        className: "col-span-1 row-span-1",
    },
    {
        name: "Dosa",
        label: "Crispy & Golden",
        value: "dosa",
        src: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700&q=80",
        className: "col-span-2 row-span-1",
    },
    {
        name: "Coffee",
        label: "Brewed Fresh",
        value: "coffee",
        src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
        className: "col-span-1 row-span-1",
    },
    {
        name: "Juice",
        label: "Fresh & Natural",
        value: "juice",
        src: "/juice2.jpg",
        className: "col-span-1 row-span-1",
    },
    {
        name: "Side Dish",
        label: "Perfect Pairings",
        value: "sideDish",
        src: "/sideDishCategory.jpg",
        className: "col-span-2 row-span-1",
    },
    {
        name: "Desserts",
        label: "Sweet Endings",
        value: "dessert",
        src: "/dessert.jpg",
        className: "col-span-1 row-span-1",
    },
]

const containerVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.07, delayChildren: 0.1 },
    },
}

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function CategoryCards() {
    return (
        /*
             * w-full self-stretch: fights the parent <main>'s items-center
             * so this section always spans the full viewport width.
         */
        <section className="relative w-full self-stretch bg-neutral-950 py-16 px-4 sm:px-6 overflow-hidden">
            <motion.div
                className="absolute hidden md:block top-10 -right-20 z-0 w-[200px] h-[200px] md:w-[500px] md:h-[500px] pointer-events-none"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
                <Image
                    src="/clipArt1.png"
                    alt="clipArt1"
                    fill
                    aria-hidden="true"
                    className="object-contain opacity-20"
                />
            </motion.div>


            <h1 className="absolute top-0 select-none w-full text-center whitespace-nowrap text-[12vw] lg:text-[8vw] font-black uppercase leading-none tracking-tighter text-white/3">
                Explore Our Menu
            </h1>

            <div className="max-w-7xl mx-auto">

                {/* ── Header ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="mb-10 md:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
                >
                    <div>
                        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-3">
                            <span className="h-px w-8 bg-primary inline-block" />
                            Our Menu
                        </p>
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] text-white"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Browse by <br />
                            <span className="text-primary italic">Category</span>
                        </h2>
                    </div>
                    <p className="text-neutral-500 text-sm leading-relaxed max-w-xs sm:text-right">
                        Nine curated categories, one unforgettable dining experience.
                    </p>
                </motion.div>

                {/* ── Bento Grid ──
                    Mobile  : 2 equal columns, all cards same height (aspect-[4/3])
                    md+     : 4 columns with intentional span/row variations
                ── */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="
                        grid gap-3 sm:gap-4
                        grid-cols-2
                        md:grid-cols-4
                        md:grid-rows-[200px_200px_180px_180px]
                        auto-rows-[160px]
                    "
                >
                    {categories.map((cat) => (
                        <motion.div
                            key={cat.name}
                            variants={cardVariants}
                            /*
                             * On mobile every card is col-span-1 row-span-1.
                             * On md+ we apply the individual bento spans via className.
                             * We strip the mobile-irrelevant spans by splitting the class string.
                             */
                            className={`
                                relative rounded-2xl overflow-hidden cursor-pointer group
                                col-span-1 row-span-1
                                ${cat.className.replace("col-span-2", "md:col-span-2").replace("row-span-2", "md:row-span-2")}
                            `}
                        >
                            <Link
                                href={`/menu?category=${encodeURIComponent(cat.value)}`}
                                className="absolute inset-0 z-10"
                                aria-label={`Browse ${cat.name}`}
                            />

                            {/* Background image */}
                            <motion.img
                                src={cat.src}
                                alt={cat.name}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                            />

                            {/* Base dark gradient — always visible */}
                            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-transparent" />

                            {/* Hover reveal overlay */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]"
                            />

                            {/* Corner accent dot */}
                            <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                                <p className="text-primary text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-semibold mb-0.5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                                    {cat.label}
                                </p>
                                <div className="flex items-end justify-between gap-2">
                                    <h3
                                        className="text-white bg-black/15 border border-gray-400/25 px-4 py-2 rounded-lg backdrop-blur-xs font-black uppercase leading-tight text-sm sm:text-base md:text-lg lg:text-xl"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        {cat.name}
                                    </h3>
                                    {/* Arrow — slides in on hover */}
                                    <motion.span
                                        initial={{ x: -6, opacity: 0 }}
                                        whileHover={{ x: 0, opacity: 1 }}
                                        className="text-primary text-lg shrink-0 mb-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300"
                                    >
                                        →
                                    </motion.span>
                                </div>
                            </div>

                            {/* "Featured" badge only for Arachchi Special */}
                            {cat.name === "Arachchi Special" && (
                                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-primary text-black text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                                    Featured
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* ── Bottom note ── */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-8 text-center text-neutral-600 text-sm uppercase tracking-widest"
                >
                    Tap any category to explore the full menu
                </motion.p>
            </div>
        </section>
    )
}