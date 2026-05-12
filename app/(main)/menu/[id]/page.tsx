// app/(main)/menu/[id]/page.tsx
import ProductPageClient from "@/components/menu/ProductPageClient";
import { getProductReviews, getUserReviewForProduct } from "@/lib/actions/review.actions";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import mongoose from "mongoose";
import Image from "next/image";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import ReviewSection from "@/components/menu/ReviewSection";
import RelatedProducts from "@/components/menu/RelatedProducts";
import type { Metadata } from "next";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;

    await connectDB();
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return { title: "Product Not Found" };
    }

    const product = await Product.findById(id).lean();
    if (!product) return { title: "Product Not Found" };

    const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

    return {
        title: product.name,
        description: product.description.slice(0, 160), // meta descriptions max 160 chars

        openGraph: {
            title: `${product.name} | Arachchi Restaurant`,
            description: product.description.slice(0, 160),
            images: [
                {
                    url: product.image,
                    width: 1200,
                    height: 630,
                    alt: product.name,
                },
            ],
            url: `${baseUrl}/menu/${id}`,
        },

        twitter: {
            card: "summary_large_image",
            title: product.name,
            description: product.description.slice(0, 160),
            images: [product.image],
        },
    };
}

export default async function SingleProduct({ params }: ProductPageProps) {
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) notFound();

    await connectDB();
    const product = await Product.findById(id).lean();
    if (!product) notFound();

    const productData = JSON.parse(JSON.stringify(product));

    // Fetch reviews + related products + user review status in parallel
    const session = await auth();
    const [
        { data: reviews },
        { hasReviewed },
        relatedRaw,
    ] = await Promise.all([
        getProductReviews(id),
        session
            ? getUserReviewForProduct(id)
            : Promise.resolve({ hasReviewed: false }),
        // Same category, exclude current, limit 4
        Product.find({
            category: productData.category,
            _id: { $ne: new mongoose.Types.ObjectId(id) },
            available: true,
        })
            .limit(4)
            .lean(),
    ]);

    const related = JSON.parse(JSON.stringify(relatedRaw));

    return (
        <div className="relative min-h-screen w-full self-stretch bg-neutral-950 overflow-x-hidden">

            {/* Ambient top glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2
                            w-[700px] h-[300px] bg-primary/8 rounded-full blur-[100px]" />

            {/* Grain overlay */}
            <div
                className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">

                {/* ── Product section ───────────────────────────────── */}
                <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-start">

                    {/* Image panel */}
                    <div className="md:sticky md:top-28">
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
                            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                            {productData.discountPrice > 0 &&
                                productData.discountPrice < productData.price && (
                                    <div className="absolute top-5 left-5 bg-primary text-black text-xs
                    font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                                        SALE
                                    </div>
                                )}
                        </div>

                        {/* Info strip */}
                        <div className="mt-4 grid grid-cols-3 gap-3">
                            {[
                                { label: "Rating", value: `${productData.rating} ★` },
                                { label: "Reviews", value: productData.numReviews },
                                { label: "Serves", value: productData.portion ?? 1 },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="bg-neutral-900 border border-white/5 rounded-2xl
                    flex flex-col items-center justify-center py-4 gap-1"
                                >
                                    <span className="text-xl font-black text-primary leading-none font-oswald">
                                        {item.value}
                                    </span>
                                    <span className="text-neutral-600 text-[10px] uppercase tracking-widest">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product info + cart */}
                    <ProductPageClient product={productData} />
                </div>

                {/* ── Divider ───────────────────────────────────────── */}
                <div className="border-t border-white/5 mt-20" />

                {/* ── Reviews ───────────────────────────────────────── */}
                <ReviewSection
                    productId={id}
                    reviews={reviews ?? []}
                    hasReviewed={hasReviewed}
                    rating={productData.rating}
                    numReviews={productData.numReviews}
                />

                {/* ── Related products ──────────────────────────────── */}
                <RelatedProducts products={related} />
            </div>
        </div>
    );
}