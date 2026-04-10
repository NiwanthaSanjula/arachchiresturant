"use client";

// Splits into two columns on desktop:
//   Left  → cart items list
//   Right → address + payment + order summary

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";
import { IAddressClient } from "@/types/address";
import { FiShoppingCart } from "react-icons/fi";

interface Props {
    savedAddresses: IAddressClient[];
}

export default function CartPageClient({ savedAddresses }: Props) {
    const items = useCartStore((state) => state.items);

    // Empty cart state
    if (items.length === 0) {
        return (
            <div className="text-center py-24">
                <FiShoppingCart className="w-16 h-16 text-neutral-600 mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
                <p className="text-neutral-400 mb-6">Add some delicious items from the menu</p>
                <Link
                    href="/menu"
                    className="bg-primary hover:bg-primary/75 text-white font-semibold 
            px-8 py-3 rounded-xl transition-colors"
                >
                    Browse Menu
                </Link>
            </div>
        );
    }

    return (
        <div className="grid lg:grid-cols-5 gap-8">
            {/* Cart items — takes up more space */}
            <div className="lg:col-span-3 space-y-4">
                <p className="text-neutral-400 text-sm">
                    {items.length} {items.length === 1 ? "item" : "items"} in your cart
                </p>
                {items.map((item) => (
                    <CartItem key={item.id} item={item} />
                ))}
            </div>

            {/* Order summary sidebar */}
            <div className="lg:col-span-2">
                <div className="sticky top-24">
                    <OrderSummary savedAddresses={savedAddresses} />
                </div>
            </div>
        </div>
    );
}