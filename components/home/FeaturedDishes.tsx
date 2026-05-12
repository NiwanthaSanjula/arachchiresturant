// components/home/FeaturedDishes.tsx
// Pulls isFeatured products from DB and shows them in a horizontal scroll row.
// Server Component — data fetched on the server, no useEffect needed.

import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import ProductCard from "@/components/menu/ProductCard";

interface FeaturedProduct {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice: number;
    category: string;
    image: string;
    portion: number;
    rating: number;
    numReviews: number;
}

async function getFeaturedProducts(): Promise<FeaturedProduct[]> {
    await connectDB();
    const products = await Product.find({ isFeatured: true, available: true })
        .select("name slug description price discountPrice category image portion rating numReviews")
        .limit(6)
        .lean<FeaturedProduct[]>();
    return JSON.parse(JSON.stringify(products));
}

export default async function FeaturedDishes() {
    const products = await getFeaturedProducts();
    if (products.length === 0) return null;

    return (
        <section className="relative w-full self-stretch bg-neutral-950 py-16 md:py-24 px-4 sm:px-6 overflow-hidden">

            {/* Ghost heading */}
            <div className="pointer-events-none absolute -top-4 left-0 right-0 z-0 flex justify-center overflow-hidden">
                <span
                    className="select-none whitespace-nowrap text-[18vw] lg:text-[14vw] font-black uppercase leading-none tracking-tighter text-white/3"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    FEATURED
                </span>
            </div>

            {/* Grain overlay */}
            <div
                className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto">

                {/* ── Header ── */}
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 md:mb-14">
                    <div>
                        <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-3">
                            <span className="h-px w-8 bg-primary inline-block" />
                            Chef&apos;s Selection
                        </p>
                        <h2
                            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] text-white"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            Featured <br />
                            <span className="text-primary italic">Dishes</span>
                        </h2>
                    </div>
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 text-neutral-500 hover:text-primary
              text-xs uppercase tracking-widest font-semibold transition-colors group"
                    >
                        View full menu
                        <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* ── Cards grid ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}