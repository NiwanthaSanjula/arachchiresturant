"use client";

// Clears the Zustand cart after a successful Stripe payment.
// Must be client component because useCartStore is client-side state.
// Rendered inside order-success page with useEffect to run once.

import { useEffect } from "react";
import { useCartStore } from "@/store/cartStore";

export default function ClearCartOnSuccess() {
    const clearCart = useCartStore((state) => state.clearCart);
    useEffect(() => { clearCart(); }, [clearCart]);
    return null; // renders nothing — side effect only
}