"use client"

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiShoppingCart, FiStar } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";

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
}

export default function ProductCard({ product }: { product: Product }) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem({
            id: product._id,
            name: product.name,
            price: product.discountPrice ?? product.price,
            image: product.image,
        });
        toast.success(`${product.name} added!`);
    };

    const displayPrice = product.discountPrice && product.discountPrice > 0 ? product.discountPrice : product.price;
    const hasDiscount = product.discountPrice != null && product.discountPrice > 0 && product.discountPrice < product.price;

    return (
        <Link href={`/menu/${product._id}`} className="block h-full">
            <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative h-[420px] rounded-2xl overflow-hidden group cursor-pointer"
            >
                {/* ── Full-bleed image ── */}
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />

                {/* ── Category pill (top-left) ── */}
                <span className="absolute top-3 left-3 z-10 bg-black/50 backdrop-blur-sm
                                 border border-white/10 text-[10px] font-semibold uppercase
                                 tracking-wider text-neutral-300 px-2.5 py-1 rounded-full">
                    {product.category}
                </span>

                {/* ── Discount badge (top-right) ── */}
                {hasDiscount && (
                    <span className="absolute top-3 right-3 z-10 bg-primary text-black
                                     text-[10px] font-black uppercase tracking-widest
                                     px-2.5 py-1 rounded-full">
                        SALE
                    </span>
                )}

                {/* ── Rating (top-right, below sale badge if present) ── */}
                {product.rating > 0 && (
                    <div className={`absolute z-10 flex items-center gap-1
                                    bg-black/50 backdrop-blur-sm border border-white/10
                                    rounded-full px-2 py-0.5
                                    ${hasDiscount ? "top-10 right-3" : "top-3 right-3"}`}>
                        <FiStar className="w-3 h-3 text-primary fill-primary" />
                        <span className="text-white text-[10px] font-bold">
                            {product.rating.toFixed(1)}
                        </span>
                    </div>
                )}

                {/* ── Smooth glass overlay — fades from transparent at top to frosted at bottom ── */}
                <div className="absolute inset-0 z-10"
                    style={{
                        background: "linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.85) 30%, rgba(10,10,10,0.4) 55%, transparent 75%)",
                        backdropFilter: "blur(0px)",
                    }}
                />

                {/* Layered blur that intensifies toward the bottom */}
                <div className="absolute inset-x-0 bottom-0 h-3/4 z-10"
                    style={{
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        maskImage: "linear-gradient(to top, black 40%, transparent 100%)",
                        WebkitMaskImage: "linear-gradient(to top, black 40%, transparent 100%)",
                    }}
                />

                {/* ── Content sits above the glass ── */}
                <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col px-4 pb-4 pt-2">

                    {/* Name */}
                    <h3
                        className="font-black uppercase leading-tight text-lg text-white mb-1 line-clamp-1"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2 mb-2">
                        {product.description.replace(/<[^>]*>/g, "")}
                    </p>

                    {/* Portions pill */}
                    <p className="text-primary bg-primary/15 border border-primary/40
                                  px-2 py-0.5 rounded-full w-fit text-xs mb-3 leading-relaxed">
                        {product.portion} Portions
                    </p>

                    {/* Price row */}
                    <div className="flex flex-col mb-3">
                        <span
                            className="text-xl font-black text-primary leading-none"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Rs. {displayPrice.toLocaleString()}
                        </span>
                        {hasDiscount && (
                            <span className="text-neutral-500 text-xs line-through mt-0.5">
                                Rs. {product.price.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Add to cart — full width */}
                    <motion.button
                        onClick={handleAddToCart}
                        whileTap={{ scale: 0.97 }}
                        className="w-full flex items-center justify-center gap-2
                                   bg-primary hover:bg-white text-black
                                   text-xs font-black uppercase tracking-wider
                                   py-3 rounded-xl transition-colors duration-200"
                    >
                        <FiShoppingCart className="w-3.5 h-3.5" />
                        Add to Cart
                    </motion.button>
                </div>

                {/* Hover glow edge */}
                <div className="absolute inset-x-0 bottom-0 h-px z-30
                                bg-linear-to-r from-transparent via-primary/50 to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
        </Link>
    );
}