// Server Component — fetches saved addresses then hands off to client components

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyAddresses } from "@/lib/actions/address.actions";
import CartPageClient from "@/components/cart/CartPageClient";

export const metadata = { title: "Your Cart" };

export default async function CartPage() {
    const session = await auth();
    if (!session) redirect("/login?callbackUrl=/cart");

    const { data: addresses } = await getMyAddresses();

    return (
        <div className="min-h-screen px-4 py-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
                <CartPageClient savedAddresses={addresses} />
            </div>
        </div>
    );
}