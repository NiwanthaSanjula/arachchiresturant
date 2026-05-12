"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { deleteProduct, toggleProductAvailability } from "@/lib/actions/admin.actions";
import ProductForm from "./ProductForm";
import { FiEdit2, FiTrash2, FiStar } from "react-icons/fi";
import { MdRestaurantMenu } from "react-icons/md";
import toast from "react-hot-toast";

interface Product {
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

interface Props {
    products: Product[];
    onRefresh: () => void;
}

export default function ProductsTable({ products: initialProducts, onRefresh }: Props) {
    const [products, setProducts] = useState(initialProducts);
    const [editProduct, setEditProduct] = useState<Product | null>(null);
    const [isPending, startTransition] = useTransition();

    const handleDelete = (id: string, name: string) => {
        if (!confirm(`Delete "${name}"? This also removes all its reviews.`)) return;
        startTransition(async () => {
            const result = await deleteProduct(id);
            if (result.success) {
                setProducts((prev) => prev.filter((p) => p._id !== id));
                toast.success("Product deleted");
            } else {
                toast.error(result.message ?? "Failed");
            }
        });
    };

    const handleToggle = (id: string, current: boolean) => {
        startTransition(async () => {
            const result = await toggleProductAvailability(id, !current);
            if (result.success) {
                setProducts((prev) =>
                    prev.map((p) => p._id === id ? { ...p, available: !current } : p)
                );
            }
        });
    };

    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24
                            bg-neutral-900 border border-white/5 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-neutral-800 border border-white/5
                                flex items-center justify-center mb-4">
                    <MdRestaurantMenu className="w-6 h-6 text-neutral-600" />
                </div>
                <p className="text-white font-black uppercase text-lg"
                    style={{ fontFamily: "'Oswald', sans-serif" }}>
                    No Products Yet
                </p>
                <p className="text-neutral-600 text-xs mt-1">Add your first item above</p>
            </div>
        );
    }

    return (
        <>
            {editProduct && (
                <ProductForm
                    product={editProduct}
                    onClose={() => setEditProduct(null)}
                    onSaved={() => { onRefresh(); setEditProduct(null); }}
                />
            )}

            <div className="space-y-2">
                {products.map((product, i) => (
                    <motion.div
                        key={product._id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.03 }}
                        className="bg-neutral-900 border border-white/5 hover:border-white/10
                                   rounded-2xl p-4 flex items-center gap-4 transition-colors group"
                    >
                        {/* Image */}
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden
                                        bg-neutral-800 border border-white/5 shrink-0">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="64px"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                <p
                                    className="text-white font-black text-sm sm:text-base truncate"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {product.name}
                                </p>
                                {product.isFeatured && (
                                    <span className="inline-flex items-center gap-1 text-[9px] font-black
                                                     uppercase tracking-widest text-primary bg-primary/10
                                                     border border-primary/20 px-2 py-0.5 rounded-full">
                                        <FiStar className="w-2.5 h-2.5" />
                                        Featured
                                    </span>
                                )}
                            </div>
                            <p className="text-neutral-600 text-xs mb-1">{product.category}</p>
                            <div className="flex items-center gap-3">
                                <span
                                    className="text-primary font-black text-sm sm:text-base"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    Rs. {product.price.toLocaleString()}
                                </span>
                                {product.discountPrice > 0 && (
                                    <span className="text-neutral-600 text-xs line-through">
                                        Rs. {product.discountPrice.toLocaleString()}
                                    </span>
                                )}
                                <span className="text-neutral-600 text-xs hidden sm:inline">
                                    ★ {product.rating.toFixed(1)} ({product.numReviews})
                                </span>
                            </div>
                        </div>

                        {/* Availability toggle */}
                        {/* Availability toggle */}
                        <div className="flex flex-col items-center gap-1.5 shrink-0">
                            <motion.button
                                type="button" // Always good practice in forms
                                onClick={() => handleToggle(product._id, product.available)}
                                disabled={isPending}
                                whileTap={{ scale: 0.95 }}
                                className={`relative w-11 h-6 rounded-full transition-colors duration-300 border flex items-center px-1
      ${product.available
                                        ? "bg-primary/20 border-primary/40 justify-end"
                                        : "bg-neutral-800 border-white/5 justify-start"}`}
                            >
                                <motion.span
                                    layout // This handles the smooth sliding automatically
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    className={`w-4 h-4 rounded-full shadow-lg ${product.available ? "bg-primary" : "bg-white"}`}
                                />
                            </motion.button>

                            <span
                                className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-300
      ${product.available ? "text-primary" : "text-neutral-600"}`}
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                {product.available ? "Live" : "Off"}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 shrink-0">
                            <button
                                onClick={() => setEditProduct(product)}
                                className="p-2.5 text-neutral-500 hover:text-primary
                                           hover:bg-primary/10 rounded-xl transition-colors"
                            >
                                <FiEdit2 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => handleDelete(product._id, product.name)}
                                disabled={isPending}
                                className="p-2.5 text-neutral-500 hover:text-red-400
                                           hover:bg-red-500/10 rounded-xl transition-colors"
                            >
                                <FiTrash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </>
    );
}