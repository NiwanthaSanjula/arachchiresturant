// Single product page
// /menu/[id] -> id = MongoDB ObjectId string

import ProductPageClient from "@/components/menu/ProductPageClient";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import mongoose from "mongoose";
import Image from "next/image";
import { notFound } from "next/navigation";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
    const { id } = await params;
    await connectDB();
    if (!mongoose.Types.ObjectId.isValid(id)) return { title: "Product not found" };
    const product = await Product.findById(id).lean();
    if (!product) return { title: "Product not found" };
    return { title: `${product.name} | Arachchi Restaurant`, description: product.description };
}

export default async function SingleProduct({ params }: ProductPageProps) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) notFound();

    await connectDB();
    const product = await Product.findById(id).lean();
    if (!product) notFound();

    const productData = JSON.parse(JSON.stringify(product));

    return (
        <div className="min-h-screen w-full self-stretch bg-neutral-950 pt-8">



            {/* ── Ambient top glow ── */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2
                            w-[700px] h-[300px] bg-primary/8 rounded-full blur-[100px]" />

            {/* ── Grain overlay ── */}
            <div
                className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
                <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-start">

                    {/* ── Image panel ── */}
                    <div className="md:sticky md:top-28">

                        {/* Main image */}
                        <div className="relative aspect-square rounded-3xl overflow-hidden
                                        bg-neutral-900 border border-white/5 shadow-2xl shadow-black/60">
                            <Image
                                src={productData.image}
                                alt={productData.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                            {/* Bottom gradient so text above can sit on it if needed */}
                            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

                            {/* Discount ribbon */}
                            {productData.discountPrice > 0 && productData.discountPrice < productData.price && (
                                <div className="absolute top-5 left-5 bg-primary text-black text-xs
                                                font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                                    SALE
                                </div>
                            )}
                        </div>

                        {/* Info strip below image */}
                        <div className="mt-4 grid grid-cols-3 gap-3">
                            {[
                                { label: "Rating", value: `${productData.rating} ★` },
                                { label: "Reviews", value: productData.numReviews },
                                { label: "Serves", value: productData.portion },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="bg-neutral-900 border border-white/5 rounded-2xl
                                               flex flex-col items-center justify-center py-4 gap-1"
                                >
                                    <span
                                        className="text-xl font-black text-primary leading-none"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        {item.value}
                                    </span>
                                    <span className="text-neutral-600 text-[10px] uppercase tracking-widest">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Product info + cart (client) ── */}
                    <ProductPageClient product={productData} />
                </div>
            </div>
        </div>
    );
}