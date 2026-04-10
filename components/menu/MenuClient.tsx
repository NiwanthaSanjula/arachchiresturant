"use client"

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiSliders } from "react-icons/fi";
import ProductCard from "./ProductCard";
import Image from "next/image";

interface Product {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice?: number;
    category: string;
    image: string;
    portion: number;
    isFeatured: boolean;
    rating: number;
    numReviews: number;
    available: boolean;
}

interface MenuClientProps {
    initialProducts: Product[];
    categories: string[];
    initialCategory: string;
    initialSearch: string;
    initialSort: string;
}

const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "price_asc", label: "Price: Low → High" },
    { value: "price_desc", label: "Price: High → Low" },
    { value: "name", label: "A → Z" },
];

export default function MenuClient({
    initialProducts,
    categories,
    initialCategory,
    initialSearch,
    initialSort,
}: MenuClientProps) {
    const [search, setSearch] = useState(initialSearch);
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [sort, setSort] = useState(initialSort);

    const filtered = useMemo(() => {
        let result = [...initialProducts];
        if (activeCategory !== "All") result = result.filter((p) => p.category.toLowerCase() === activeCategory.toLocaleLowerCase());
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(
                (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
            );
        }
        result.sort((a, b) => {
            switch (sort) {
                case "price_asc": return a.price - b.price;
                case "price_desc": return b.price - a.price;
                case "name": return a.name.localeCompare(b.name);
                default: return 0;
            }
        });
        return result;
    }, [initialProducts, search, activeCategory, sort]);

    return (
        <div className="relative">

            <motion.div
                className="absolute hidden md:block md:right-0 lg:-right-75 z-0 w-[200px] h-[200px] md:w-[500px] md:h-[500px] pointer-events-none"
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

            <motion.div
                className="absolute hidden md:block -left-100 -bottom-25 z-0 w-[200px] h-[200px] md:w-[500px] md:h-[500px] pointer-events-none"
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


            {/* ── Controls Row ── */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">

                {/* Search */}
                <div className="relative flex-1">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search dishes…"
                        className="w-full bg-neutral-900 border border-white/8 hover:border-white/15 focus:border-primary/60
                                   rounded-xl pl-11 pr-4 py-3 text-white text-sm placeholder:text-neutral-600
                                   outline-none transition-colors duration-200"
                    />
                </div>

                {/* Sort */}
                <div className="relative">
                    <FiSliders className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4 pointer-events-none" />
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="appearance-none bg-neutral-900 border border-white/8 hover:border-white/15
                                   focus:border-primary/60 rounded-xl pl-11 pr-8 py-3 text-white text-sm
                                   outline-none transition-colors duration-200 cursor-pointer"
                    >
                        {sortOptions.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* ── Category Pills ── */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCategory(cat)}
                            className="relative whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="activePill"
                                    className="absolute inset-0 rounded-full bg-primary"
                                    transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}
                                />
                            )}
                            <span className={`relative z-10 ${isActive ? "text-black" : "text-neutral-400 hover:text-white"}`}>
                                {cat}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* ── Result count ── */}
            <div className="flex items-center justify-between mb-6">
                <p className="text-neutral-500 text-xs uppercase tracking-widest">
                    {filtered.length} {filtered.length === 1 ? "item" : "items"}
                    {activeCategory !== "All" && <span className="text-primary"> · {activeCategory}</span>}
                </p>
                {(search || activeCategory !== "All") && (
                    <button
                        onClick={() => { setSearch(""); setActiveCategory("All"); }}
                        className="text-xs text-neutral-500 hover:text-primary transition-colors uppercase tracking-widest"
                    >
                        Clear ✕
                    </button>
                )}
            </div>

            {/* ── Grid ── */}
            <AnimatePresence mode="wait">
                {filtered.length > 0 ? (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                    >
                        {filtered.map((product, i) => (
                            <motion.div
                                key={product._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center justify-center py-28 text-center"
                    >
                        <div className="text-6xl mb-6">🍽️</div>
                        <h3
                            className="text-2xl font-black uppercase text-white mb-2"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Nothing found
                        </h3>
                        <p className="text-neutral-500 text-sm mb-6 max-w-xs">
                            {search
                                ? `No dishes matching "${search}"`
                                : `No items in ${activeCategory} yet`}
                        </p>
                        <button
                            onClick={() => { setSearch(""); setActiveCategory("All"); }}
                            className="px-6 py-2.5 bg-primary text-black text-xs font-black uppercase tracking-widest rounded-full hover:bg-white transition-colors duration-200"
                        >
                            Clear Filters
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}