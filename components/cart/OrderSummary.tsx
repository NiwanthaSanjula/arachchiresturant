"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { placeOrder } from "@/lib/actions/order.actions";
import { calculateDeliveryFee, FREE_DELIVERY_THRESHOLD } from "@/lib/pricing";
import { IAddressClient } from "@/types/address";
import AddressSelector from "./AddressSelector";
import { FiCreditCard, FiTruck } from "react-icons/fi";
import toast from "react-hot-toast";

interface Props {
    savedAddresses: IAddressClient[];
}

export default function OrderSummary({ savedAddresses }: Props) {
    const router = useRouter();
    const { items, clearCart } = useCartStore();

    const [selectedAddress, setSelectedAddress] = useState<string>("");
    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
        // Auto-select the default address if one exists
        savedAddresses.find((a) => a.isDefault)?._id ?? null
    );
    const [paymentMethod, setPaymentMethod] = useState<"card" | "cod">("card");
    const [placing, setPlacing] = useState(false);

    // Set default address text on mount
    useState(() => {
        const def = savedAddresses.find((a) => a.isDefault);
        if (def) {
            setSelectedAddress(
                `${def.houseNo} ${def.street}, ${def.city} | ${def.phone}`
            );
        }
    });

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = calculateDeliveryFee(subtotal);
    const total = subtotal + deliveryFee;

    const handlePlaceOrder = async () => {
        if (!selectedAddress) {
            toast.error("Please select a delivery address");
            return;
        }
        if (items.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        setPlacing(true);

        const result = await placeOrder({
            items,
            address: selectedAddress,
            paymentMethod,
        });

        setPlacing(false);

        if (!result.success) {
            toast.error(result.message || "Failed to place order");
            return;
        }

        if (result.paymentMethod === "card" && result.stripeUrl) {
            // Redirect to Stripe Checkout — cart cleared after webhook confirms payment
            window.location.href = result.stripeUrl;
            return;
        }

        // COD — order is confirmed, clear cart and redirect
        clearCart();
        router.push(`/order-success?orderId=${result.orderId}`);
    };

    return (
        <div className="space-y-6">
            {/* Address selector */}
            <AddressSelector
                savedAddresses={savedAddresses}
                selectedAddressId={selectedAddressId}
                onSelect={(formatted, id) => {
                    setSelectedAddress(formatted);
                    setSelectedAddressId(id);
                }}
            />

            {/* Payment method */}
            <div className="space-y-3">
                <h3 className="font-semibold text-lg">Payment Method</h3>
                <div className="grid grid-cols-2 gap-3">
                    {/* Card */}
                    <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors
              ${paymentMethod === "card"
                                ? "border-primary bg-primary/10"
                                : "border-neutral-700 bg-neutral-800/50 hover:border-neutral-500"
                            }`}
                    >
                        <FiCreditCard className={`w-6 h-6 ${paymentMethod === "card" ? "text-primary" : "text-neutral-400"}`} />
                        <span className="text-sm font-medium">Pay Online</span>
                        <span className="text-xs text-neutral-500">Visa, Mastercard</span>
                    </button>

                    {/* COD */}
                    <button
                        type="button"
                        onClick={() => setPaymentMethod("cod")}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-colors
              ${paymentMethod === "cod"
                                ? "border-primary bg-primary/10"
                                : "border-neutral-700 bg-neutral-800/50 hover:border-neutral-500"
                            }`}
                    >
                        <FiTruck className={`w-6 h-6 ${paymentMethod === "cod" ? "text-primary" : "text-neutral-400"}`} />
                        <span className="text-sm font-medium">Cash on Delivery</span>
                        <span className="text-xs text-neutral-500">Pay when delivered</span>
                    </button>
                </div>
            </div>

            {/* Price breakdown */}
            <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-xl p-4 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-neutral-400">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-neutral-400">Delivery fee</span>
                    {deliveryFee === 0 ? (
                        <span className="text-green-400">Free</span>
                    ) : (
                        <span>${deliveryFee.toFixed(2)}</span>
                    )}
                </div>
                {deliveryFee > 0 && (
                    <p className="text-xs text-neutral-500">
                        Add ${(FREE_DELIVERY_THRESHOLD - subtotal).toFixed(2)} more for free delivery
                    </p>
                )}
                <div className="border-t border-neutral-700 pt-3 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                </div>
            </div>

            {/* Place order button */}
            <button
                onClick={handlePlaceOrder}
                disabled={placing || items.length === 0}
                className="w-full bg-primary hover:bg-primary/75 disabled:opacity-50 
          disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl 
          transition-colors text-lg"
            >
                {placing
                    ? "Processing..."
                    : paymentMethod === "card"
                        ? "Pay with Card"
                        : "Place Order (COD)"
                }
            </button>
        </div>
    );
}