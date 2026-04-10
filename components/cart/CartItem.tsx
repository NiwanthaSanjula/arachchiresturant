"use client";

import Image from "next/image";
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
        <div className="flex gap-4 p-4 bg-neutral-800/50 border border-neutral-700/50 rounded-xl">
            {/* Product image */}
            <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-neutral-700">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
                <h3 className="font-medium truncate">{item.name}</h3>
                <p className="text-primary font-semibold mt-0.5">
                    ${item.price.toFixed(2)}
                </p>

                {/* Qty controls + remove */}
                <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-8 h-8 rounded-full bg-neutral-700 hover:bg-neutral-600 
                flex items-center justify-center transition-colors"
                        >
                            <FiMinus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-semibold w-5 text-center">{item.qty}</span>
                        <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-8 h-8 rounded-full bg-neutral-700 hover:bg-neutral-600 
                flex items-center justify-center transition-colors"
                        >
                            <FiPlus className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    {/* Line total + remove */}
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-neutral-400">
                            ${(item.price * item.qty).toFixed(2)}
                        </span>
                        <button
                            onClick={() => removeItem(item.id)}
                            className="text-neutral-500 hover:text-red-400 transition-colors"
                        >
                            <FiTrash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}