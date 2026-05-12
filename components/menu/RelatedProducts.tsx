import Link from "next/link";
import Image from "next/image";
import { IProductClient } from "@/types/product";
import { FiStar } from "react-icons/fi";

export default function RelatedProducts({ products }: { products: IProductClient[] }) {
    if (products.length === 0) return null;

    return (
        <section className="mt-20">
            {/* Header */}
            <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">
                Same Category
            </p>
            <h2 className="text-4xl font-black uppercase text-white font-oswald mb-8">
                You Might Also Like
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((product) => {
                    const displayPrice = product.discountPrice && product.discountPrice > 0
                        ? product.discountPrice
                        : product.price;
                    const hasDiscount = product.discountPrice && product.discountPrice > 0
                        && product.discountPrice < product.price;

                    return (
                        <Link key={product._id} href={`/menu/${product._id}`}>
                            <div className="bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden
                hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5
                transition-all duration-200 group">

                                {/* Image */}
                                <div className="relative h-40 bg-neutral-800 overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        sizes="(max-width: 640px) 50vw, 25vw"
                                    />
                                    {/* Gradient */}
                                    <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

                                    {/* Sale badge */}
                                    {hasDiscount && (
                                        <span className="absolute top-2 left-2 bg-primary text-black text-[9px] 
                      font-black uppercase tracking-widest px-2 py-1 rounded-full">
                                            SALE
                                        </span>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="p-3">
                                    <h3 className="font-black text-white text-sm uppercase leading-tight 
                    line-clamp-1 font-oswald">
                                        {product.name}
                                    </h3>

                                    {/* Rating row */}
                                    <div className="flex items-center gap-1 mt-1">
                                        <FiStar className="w-3 h-3 text-primary fill-primary" />
                                        <span className="text-neutral-500 text-[10px]">
                                            {product.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-primary font-black text-sm font-oswald">
                                            Rs. {displayPrice.toLocaleString()}
                                        </span>
                                        {hasDiscount && (
                                            <span className="text-neutral-700 text-xs line-through">
                                                Rs. {product.price.toLocaleString()}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}