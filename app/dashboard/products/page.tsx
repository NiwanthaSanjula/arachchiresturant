"use client";

import { useState, useEffect, useTransition } from "react";
import { getAllProducts } from "@/lib/actions/admin.actions";
import ProductsTable from "@/components/dashboard/ProductsTable";
import ProductForm from "@/components/dashboard/ProductForm";
import { FiPlus, FiSearch } from "react-icons/fi";
import { motion } from "framer-motion";

interface ProductItem {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice: number;
    category: string;
    image: string;
    portion: number;
    isFeatured: boolean;
    available: boolean;
    rating: number;
    numReviews: number;
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<ProductItem[]>([]);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [isPending, startTransition] = useTransition();

    const fetchProducts = (p = 1, s = "") => {
        startTransition(async () => {
            const result = await getAllProducts(p, s);
            setProducts(result.products);
            setTotal(result.total);
            setPages(result.pages);
        });
    };

    useEffect(() => { fetchProducts(1, ""); }, []);

    const handleSearch = (e: React.SubmitEvent) => {
        e.preventDefault();
        setPage(1);
        fetchProducts(1, search);
    };

    return (
        <div className="space-y-6 pt-2 max-w-7xl">

            {/* Add / Edit modal */}
            {showForm && (
                <ProductForm
                    onClose={() => setShowForm(false)}
                    onSaved={() => fetchProducts(page, search)}
                />
            )}

            {/* ── Header ── */}
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="text-[10px] text-primary uppercase tracking-[0.4em] font-semibold mb-2 flex items-center gap-2">
                        <span className="h-px w-6 bg-primary inline-block" />
                        Admin
                    </p>
                    <h1
                        className="text-4xl sm:text-5xl font-black text-white uppercase leading-none flex items-baseline gap-3"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Products
                        <span className="text-neutral-700 text-2xl">{total}</span>
                    </h1>
                </div>
                <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 bg-primary hover:bg-white text-black
                               font-black uppercase tracking-wider text-xs px-5 py-3
                               rounded-xl transition-colors shrink-0"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    <FiPlus className="w-4 h-4" />
                    Add Product
                </motion.button>
            </div>

            {/* ── Search ── */}
            <form onSubmit={handleSearch} className="relative max-w-sm">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products…"
                    className="w-full bg-neutral-900 border border-white/8 hover:border-white/15
                               focus:border-primary/60 rounded-xl pl-11 pr-4 py-3
                               text-white text-sm placeholder:text-neutral-600
                               outline-none transition-colors duration-200"
                />
            </form>

            {/* ── Table / Skeleton ── */}
            {isPending ? (
                <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="h-20 bg-neutral-900 rounded-2xl animate-pulse" />
                    ))}
                </div>
            ) : (
                <ProductsTable
                    products={products}
                    onRefresh={() => fetchProducts(page, search)}
                />
            )}

            {/* ── Pagination ── */}
            {pages > 1 && (
                <div className="flex justify-center gap-2 pt-2">
                    {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                        <button
                            key={p}
                            onClick={() => { setPage(p); fetchProducts(p, search); }}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs
                                        font-black uppercase transition-colors
                                        ${p === page
                                    ? "bg-primary text-black"
                                    : "bg-neutral-900 border border-white/5 text-neutral-500 hover:text-white"
                                }`}
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}