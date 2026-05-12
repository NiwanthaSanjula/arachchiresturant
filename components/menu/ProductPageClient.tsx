"use client"

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingCart, FiStar, FiUsers } from "react-icons/fi";
import { MdOutlineRestaurantMenu } from "react-icons/md";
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
    rating: number;
    numReviews: number;
    isFeatured: boolean;
}

export default function ProductPageClient({ product }: { product: Product }) {
    const [qty, setQty] = useState(1);
    const addItem = useCartStore((state) => state.addItem);

    const displayPrice = product.discountPrice && product.discountPrice > 0
        ? product.discountPrice
        : product.price;
    const hasDiscount = product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price;
    const subtotal = displayPrice * qty;

    const handleAddToCart = () => {
        for (let i = 0; i < qty; i++) {
            addItem({
                id: product._id,
                name: product.name,
                price: displayPrice,
                image: product.image,
            });
        }
        toast.success(`${qty}× ${product.name} added to cart`);
    };

    return (
        <div className="flex flex-col gap-6">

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

            {/* ── Back link ── */}
            <Link
                href="/menu"
                className="inline-flex items-center gap-2 text-neutral-500 hover:text-primary
                           transition-colors text-xs uppercase tracking-widest font-semibold w-fit"
            >
                <FiArrowLeft className="w-3.5 h-3.5" />
                Back to menu
            </Link>

            {/* ── Category + Featured ── */}
            <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20
                                 text-primary text-[10px] font-bold uppercase tracking-widest
                                 px-3 py-1.5 rounded-full">
                    <MdOutlineRestaurantMenu className="w-3 h-3" />
                    {product.category}
                </span>
                {product.isFeatured && (
                    <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10
                                     text-neutral-300 text-[10px] font-bold uppercase tracking-widest
                                     px-3 py-1.5 rounded-full">
                        ✦ Featured
                    </span>
                )}
            </div>

            {/* ── Name ── */}
            <div>
                <h1
                    className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.92] text-white"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    {product.name}
                </h1>
            </div>

            {/* ── Rating + reviews ── */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <FiStar
                            key={star}
                            className={`w-4 h-4 ${star <= Math.round(product.rating)
                                ? "text-primary fill-primary"
                                : "text-neutral-700"
                                }`}
                        />
                    ))}
                    <span className="text-white font-bold text-sm ml-1">{product.rating.toFixed(1)}</span>
                </div>
                <div className="h-4 w-px bg-white/10" />
                <div className="flex items-center gap-1.5 text-neutral-500 text-xs">
                    <FiUsers className="w-3.5 h-3.5" />
                    {product.numReviews} reviews
                </div>
                <div className="h-4 w-px bg-white/10" />
                <div className="flex items-center gap-1.5 text-neutral-500 text-xs">
                    <MdOutlineRestaurantMenu className="w-3.5 h-3.5" />
                    Serves {product.portion}
                </div>
            </div>

            {/* ── Price ── */}
            <div className="flex items-end gap-3">
                <span
                    className="text-4xl font-black text-primary leading-none"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    Rs. {displayPrice.toLocaleString()}
                </span>
                {hasDiscount && (
                    <span className="text-neutral-600 text-lg line-through mb-0.5">
                        Rs. {product.price.toLocaleString()}
                    </span>
                )}
            </div>

            {/* ── Description ── */}
            <div
                className="text-neutral-400 text-sm leading-relaxed border-t border-white/5 pt-6
               prose prose-invert prose-sm max-w-none
               prose-p:text-neutral-400 prose-strong:text-white
               prose-li:text-neutral-400 prose-ul:pl-4 prose-ol:pl-4"
                dangerouslySetInnerHTML={{ __html: product.description }}
            />

            {/* ── Quantity + Subtotal ── */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border-t border-white/5 pt-6">

                {/* Qty stepper */}
                <div className="flex items-center gap-0 bg-neutral-900 border border-white/8 rounded-xl backdrop-blur-xs overflow-hidden">
                    <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="w-11 h-11 flex items-center justify-center text-neutral-400
                                   hover:text-white hover:bg-white/5 transition-colors"
                    >
                        <FiMinus className="w-3.5 h-3.5" />
                    </button>
                    <span
                        className="w-12 text-center text-white font-black text-lg border-x border-white/8"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        {qty}
                    </span>
                    <button
                        onClick={() => setQty(Math.min(99, qty + 1))}
                        className="w-11 h-11 flex items-center justify-center text-neutral-400
                                   hover:text-white hover:bg-white/5 transition-colors"
                    >
                        <FiPlus className="w-3.5 h-3.5" />
                    </button>
                </div>

                {/* Subtotal pill */}
                <div className="flex items-center gap-2 bg-neutral-900 border border-white/8 backdrop-blur-xs rounded-xl px-5 h-11">
                    <span className="text-neutral-500 text-xs uppercase tracking-widest">Subtotal</span>
                    <span
                        className="text-white font-black text-lg"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Rs. {subtotal.toLocaleString()}
                    </span>
                </div>
            </div>

            {/* ── Add to cart ── */}
            <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-white
                           text-black font-black uppercase tracking-wider text-sm
                           py-4 rounded-2xl transition-colors duration-200 mt-2"
                style={{ fontFamily: "'Oswald', sans-serif" }}
            >
                <FiShoppingCart className="w-5 h-5" />
                {qty > 1 ? `Add ${qty} items — Rs. ${subtotal.toLocaleString()}` : "Add to Cart"}
            </motion.button>
        </div>
    );
}