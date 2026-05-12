"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { toggleReviewFeatured } from "@/lib/actions/admin.actions";
import { FiStar, FiUser } from "react-icons/fi";
import { MdStar } from "react-icons/md";
import toast from "react-hot-toast";

interface Review {
    _id: string;
    rating: number;
    comment: string;
    isFeatured: boolean;
    createdAt: string;
    user: { name: string; image?: string };
    product: { name: string };
}

function StarRow({ rating }: { rating: number }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
                <FiStar
                    key={s}
                    className={`w-3 h-3 ${s <= rating ? "text-primary fill-primary" : "text-neutral-700 fill-neutral-700"}`}
                />
            ))}
        </div>
    );
}

export default function ReviewsTable({ reviews: initialReviews }: { reviews: Review[] }) {
    const [reviews, setReviews] = useState(initialReviews);
    const [isPending, startTransition] = useTransition();

    const handleToggleFeatured = (id: string, current: boolean) => {
        startTransition(async () => {
            const result = await toggleReviewFeatured(id, !current);
            if (result.success) {
                setReviews((prev) =>
                    prev.map((r) => r._id === id ? { ...r, isFeatured: !current } : r)
                );
                toast.success(current ? "Removed from featured" : "Added to featured");
            }
        });
    };

    if (reviews.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24
                            bg-neutral-900 border border-white/5 rounded-2xl">
                <div className="w-14 h-14 rounded-2xl bg-neutral-800 border border-white/5
                                flex items-center justify-center mb-4">
                    <MdStar className="w-6 h-6 text-neutral-600" />
                </div>
                <p className="text-white font-black uppercase text-lg"
                    style={{ fontFamily: "'Oswald', sans-serif" }}>
                    No Reviews Yet
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {reviews.map((review, i) => (
                <motion.div
                    key={review._id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.03 }}
                    className={`bg-neutral-900 border rounded-2xl p-4 sm:p-5 transition-colors duration-200
                                ${review.isFeatured
                            ? "border-primary/20 bg-primary/2"
                            : "border-white/5 hover:border-white/10"
                        }`}
                >
                    <div className="flex items-start gap-4">

                        {/* Avatar */}
                        <div className="relative w-10 h-10 rounded-xl overflow-hidden
                                        bg-neutral-800 border border-white/8 shrink-0">
                            {review.user?.image ? (
                                <Image
                                    src={review.user.image}
                                    alt={review.user.name}
                                    fill className="object-cover" sizes="40px"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <FiUser className="w-4 h-4 text-neutral-600" />
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">

                            {/* Top row */}
                            <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                                <div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <p
                                            className="text-white font-black text-sm uppercase"
                                            style={{ fontFamily: "'Oswald', sans-serif" }}
                                        >
                                            {review.user?.name}
                                        </p>
                                        {review.isFeatured && (
                                            <span className="inline-flex items-center gap-1 text-[9px] font-black
                                                             uppercase tracking-widest text-primary bg-primary/10
                                                             border border-primary/20 px-2 py-0.5 rounded-full">
                                                <MdStar className="w-2.5 h-2.5" />
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-neutral-600 text-xs mt-0.5">
                                        on{" "}
                                        <span className="text-neutral-400">{review.product?.name}</span>
                                        {" · "}
                                        {new Date(review.createdAt).toLocaleDateString("en-GB", {
                                            day: "numeric", month: "short", year: "numeric",
                                        })}
                                    </p>
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                    <StarRow rating={review.rating} />
                                    {/* Feature toggle */}
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleToggleFeatured(review._id, review.isFeatured)}
                                        disabled={isPending}
                                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase
                                                    tracking-widest border transition-all duration-200
                                                    disabled:opacity-50
                                                    ${review.isFeatured
                                                ? "bg-primary/10 text-primary border-primary/30 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20"
                                                : "bg-neutral-800 text-neutral-500 border-white/5 hover:border-primary/30 hover:text-primary"
                                            }`}
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        {review.isFeatured ? "Unfeature" : "Feature"}
                                    </motion.button>
                                </div>
                            </div>

                            {/* Comment */}
                            <p className="text-neutral-400 text-sm leading-relaxed line-clamp-3">
                                {review.comment}
                            </p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}