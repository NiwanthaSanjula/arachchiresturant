"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";

interface Props {
    item: {
        id: string;
        name: string;
        price: number;
        image: string;
        qty: number;
    };
}

export default function CartItem({ item }: Props) {
    const { updateQty, removeItem } = useCartStore();

    return (
        <motion.div
            layout
            className="flex gap-4 p-3 sm:p-4 bg-neutral-900 border border-white/5
                       hover:border-white/10 rounded-2xl transition-colors duration-200 group"
        >
            {/* Image */}
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-neutral-800">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="96px"
                />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">

                {/* Top row: name + delete */}
                <div className="flex items-start justify-between gap-2">
                    <h3
                        className="font-black uppercase leading-tight text-white text-sm sm:text-base truncate"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        {item.name}
                    </h3>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => removeItem(item.id)}
                        className="shrink-0 w-7 h-7 rounded-lg bg-neutral-800 hover:bg-red-500/10
                                   border border-white/5 hover:border-red-500/30
                                   flex items-center justify-center
                                   text-neutral-600 hover:text-red-400
                                   transition-colors duration-200"
                    >
                        <FiTrash2 className="w-3.5 h-3.5" />
                    </motion.button>
                </div>

                {/* Bottom row: qty stepper + line total */}
                <div className="flex items-center justify-between gap-3 mt-3">

                    {/* Qty stepper — single connected pill */}
                    <div className="flex items-center bg-neutral-800 border border-white/5 rounded-xl overflow-hidden">
                        <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-8 h-8 flex items-center justify-center
                                       text-neutral-400 hover:text-white hover:bg-white/5
                                       transition-colors duration-150"
                        >
                            <FiMinus className="w-3 h-3" />
                        </button>
                        <span
                            className="w-8 text-center text-white font-black text-sm border-x border-white/5"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {item.qty}
                        </span>
                        <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-8 h-8 flex items-center justify-center
                                       text-neutral-400 hover:text-white hover:bg-white/5
                                       transition-colors duration-150"
                        >
                            <FiPlus className="w-3 h-3" />
                        </button>
                    </div>

                    {/* Unit price + line total */}
                    <div className="flex items-baseline gap-1.5 text-right">
                        {item.qty > 1 && (
                            <span className="text-neutral-600 text-[11px]">
                                {item.qty} × Rs. {item.price.toLocaleString()}
                            </span>
                        )}
                        <span
                            className="text-primary font-black text-base sm:text-lg leading-none"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Rs. {(item.price * item.qty).toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}