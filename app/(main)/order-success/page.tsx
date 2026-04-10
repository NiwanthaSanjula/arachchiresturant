// for Stripe: URL has ?session_id=param
// for COD: URL has ?orderId=param

import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import ClearCartOnSuccess from "@/components/orders/ClearCartOnSuccess";

interface Props {
    searchParams: { session_id?: string; orderId: string }
}

export default function OrderSuccessPage({ searchParams }: Props) {
    const isCOD = !!searchParams.orderId;

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <ClearCartOnSuccess />

            <div className="text-center max-w-md">
                <FiCheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h1 className="text-3xl font-bold mb-3">Order Placed!</h1>
                <p className="text-neutral-400 mb-2">
                    {isCOD
                        ? "Your order has been placed. Pay on delivery."
                        : "Payment confirmed. Your order is being prepared."}
                </p>
                {searchParams.orderId && (
                    <p className="text-sm text-neutral-500 mb-8">
                        Order ID: {searchParams.orderId}
                    </p>
                )}
                <div className="flex gap-4 justify-center">
                    <Link
                        href="/my-orders"
                        className="bg-primary hover:bg-primary/75 text-white font-semibold 
              px-6 py-3 rounded-xl transition-colors"
                    >
                        View My Orders
                    </Link>
                    <Link
                        href="/menu"
                        className="bg-neutral-800 hover:bg-neutral-700 text-white font-medium 
              px-6 py-3 rounded-xl transition-colors"
                    >
                        Order More
                    </Link>
                </div>

            </div>
        </div>
    )
}