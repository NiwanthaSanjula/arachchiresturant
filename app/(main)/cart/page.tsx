// Server Component — fetches saved addresses then hands off to client components

import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyAddresses } from "@/lib/actions/address.actions";
import CartPageClient from "@/components/cart/CartPageClient";

export const metadata = { title: "Your Cart | Arachchi Restaurant" };

export default async function CartPage() {
    const session = await auth();
    if (!session) redirect("/login?callbackUrl=/cart");

    const { data: addresses } = await getMyAddresses();

    return (
        <div className="min-h-screen w-full self-stretch bg-neutral-950">

            {/* Grain overlay */}
            <div
                className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />

            {/* Ambient top glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-primary/8 rounded-full blur-[100px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">

                {/* Page header */}
                <div className="mb-10 md:mb-14">
                    <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-3">
                        <span className="h-px w-8 bg-primary inline-block" />
                        Arachchi Restaurant
                    </p>
                    <h1
                        className="text-5xl sm:text-6xl md:text-7xl font-black uppercase leading-[0.92] text-white"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Your <span className="text-primary italic">Cart</span>
                    </h1>
                </div>

                <CartPageClient savedAddresses={addresses} />
            </div>
        </div>
    );
}