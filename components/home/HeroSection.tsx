"use client"

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowCircleRight } from 'react-icons/fa'

const SLIDES = [
    {
        id: 1,
        desktopImg: "/hero-1-desktop.png",
        mobileImg: "/hero-1-mobile.png",
        topTitle: "Traditional Italian",
        heading: "Taste the",
        headingAccent: "Tradition",
        subtext: "Hand-crafted pizzas with authentic Italian ingredients.",
    },
    {
        id: 2,
        desktopImg: "/hero-2-desktop.jpg",
        mobileImg: "/hero-2-mobile.jpg",
        topTitle: "Organic & Green",
        heading: "Freshly",
        headingAccent: "Picked",
        subtext: "From farm to table, the freshest salads in town.",
    },
    {
        id: 3,
        desktopImg: "/hero-3-desktop.png",
        mobileImg: "/hero-3-mobile.png",
        topTitle: "Express Delivery",
        heading: "Fast &",
        headingAccent: "Hot",
        subtext: "Free delivery on all orders over $50.",
    },
]

export default function HeroSection() {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((i) => (i + 1) % SLIDES.length)
        }, 8000)
        return () => clearInterval(timer)
    }, [index])

    const goTo = (i: number) => {
        if (i === index) return
        setIndex(i)
    }

    const slide = SLIDES[index]

    return (
        <section className="relative h-screen w-full overflow-hidden bg-neutral-950">

            {/* ── Background — full viewport ── */}
            <AnimatePresence>
                <motion.div
                    key={slide.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <div className="md:hidden h-full w-full">
                        <Image src={slide.mobileImg} alt="" fill priority className="object-cover" />
                    </div>
                    <div className="hidden md:block h-full w-full">
                        <Image src={slide.desktopImg} alt="" fill priority className="object-cover" />
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* ── Gradient overlays — full viewport ── */}
            <div
                className="absolute inset-0 z-10 hidden md:block"
                style={{
                    background: "linear-gradient(to right, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.82) 30%, rgba(5,5,5,0.35) 58%, transparent 80%)",
                }}
            />
            <div
                className="absolute inset-0 z-10 md:hidden"
                style={{
                    background: "linear-gradient(to top, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.75) 40%, rgba(5,5,5,0.2) 65%, transparent 85%)",
                }}
            />

            {/* ── All content constrained to max-w-7xl ── */}
            <div className="relative z-20 h-full w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8
                            flex flex-col">

                {/* ── Top bar: vertical accent line + logo ── */}
                <div className="flex items-center justify-between pt-24">

                    {/* Vertical accent line — decorative, desktop only */}
                    <div
                        className="hidden md:block w-px h-10 shrink-0"
                        style={{ background: "linear-gradient(to bottom, transparent, rgba(228,161,27,0.5))" }}
                    />

                    {/* Spacer on mobile */}
                    <div className="md:hidden" />

                    {/* Logo top-right within the constrained column */}
                    <div className="rounded-full border-2 border-primary/40 p-1
                                    bg-black/30 backdrop-blur-md">
                        <Image
                            src="/logoV1.jpg"
                            alt="Logo"
                            width={64}
                            height={64}
                            style={{ width: "auto", height: "auto" }}
                            className="rounded-full"
                        />
                    </div>
                </div>

                {/* ── Main content — left-aligned, capped at ~56% on desktop ── */}
                <div className="flex-1 flex flex-col
                                justify-end pb-28
                                md:justify-center md:pb-0 md:max-w-[56%]">

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={slide.id}
                            initial="hidden"
                            animate="show"
                            exit={{ opacity: 0, y: -16, transition: { duration: 0.4 } }}
                            className="flex flex-col"
                        >
                            {/* Label + counter */}
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] } }
                                }}
                                className="flex items-center gap-3 mb-5"
                            >
                                <span className="h-px w-8 bg-primary inline-block shrink-0" />
                                <span className="text-[10px] uppercase tracking-[0.4em] text-primary font-semibold">
                                    {slide.topTitle}
                                </span>
                                <span className="text-[10px] text-white/25 tracking-widest ml-auto hidden md:block">
                                    0{index + 1} / 0{SLIDES.length}
                                </span>
                            </motion.div>

                            {/* Heading */}
                            <motion.h1
                                variants={{
                                    hidden: { opacity: 0, y: 28 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] } }
                                }}
                                className="font-black uppercase leading-[0.88] tracking-tight text-white mb-2
                       text-[13vw] sm:text-[11vw] md:text-[7vw] lg:text-[6.5vw]"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                {slide.heading}
                                <br />
                                <span className="text-primary italic">{slide.headingAccent}</span>
                            </motion.h1>

                            {/* Divider */}
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, scaleX: 0 },
                                    show: { opacity: 1, scaleX: 1, transition: { duration: 0.5, delay: 0.50, ease: [0.22, 1, 0.36, 1] } }
                                }}
                                style={{ originX: 0 }}
                                className="h-[3px] w-12 bg-primary rounded-full my-5"
                            />

                            {/* Subtext */}
                            <motion.p
                                variants={{
                                    hidden: { opacity: 0, y: 16 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.75, ease: [0.22, 1, 0.36, 1] } }
                                }}
                                className="text-white/60 text-base md:text-lg font-light italic
                       leading-relaxed max-w-sm mb-8"
                            >
                                {slide.subtext}
                            </motion.p>

                            {/* CTAs */}
                            <motion.div
                                variants={{
                                    hidden: { opacity: 0, y: 16 },
                                    show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 1, ease: [0.22, 1, 0.36, 1] } }
                                }}
                                className="flex items-center gap-4"
                            >
                                <Link
                                    href="/menu"
                                    className="group flex items-center gap-2 bg-primary/25 border border-primary/75
                           px-8 py-3 rounded-full text-primary hover:shadow-lg hover:shadow-primary/75
                           text-sm font-semibold uppercase tracking-widest transition-all duration-200"
                                >
                                    View Menu
                                    <FaArrowCircleRight className="group-hover:translate-x-2 transition-all duration-200" />
                                </Link>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* ── Slide dots — bottom of constrained column ── */}
                <div className="pb-9 flex items-center gap-2.5
                                justify-center md:justify-start">
                    {SLIDES.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            className={`h-[4px] rounded-full transition-all duration-500
                                ${i === index
                                    ? "w-7 bg-primary"
                                    : "w-2 bg-white/30 hover:bg-white/50"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}