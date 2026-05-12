"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { addReview } from "@/lib/actions/review.actions";
import ReviewCard from "./ReviewCard";
import { IReviewClient } from "@/types/review";
import { FiMessageSquare, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";

interface Props {
    productId: string;
    reviews: IReviewClient[];
    hasReviewed: boolean;
    rating: number;
    numReviews: number;
}

export default function ReviewSection({
    productId,
    reviews: initialReviews,
    hasReviewed: initialHasReviewed,
    rating,
    numReviews,
}: Props) {
    const { data: session } = useSession();

    const [reviews, setReviews] = useState(initialReviews);
    const [hasReviewed, setHasReviewed] = useState(initialHasReviewed);
    const [hoveredStar, setHoveredStar] = useState(0);
    const [selectedRating, setSelectedRating] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (selectedRating === 0) { toast.error("Please select a star rating"); return; }
        if (comment.trim().length < 10) { toast.error("Review must be at least 10 characters"); return; }

        setSubmitting(true);
        const result = await addReview({ productId, rating: selectedRating, comment });
        setSubmitting(false);

        if (!result.success) { toast.error(result.message); return; }

        toast.success("Review submitted!");
        setHasReviewed(true);

        // Optimistic update — add review immediately without page reload
        setReviews((prev) => [
            {
                _id: Date.now().toString(),
                rating: selectedRating,
                comment,
                isFeatured: false,
                createdAt: new Date().toISOString(),
                user: {
                    _id: session!.user.id,
                    name: session!.user.name ?? "You",
                    image: session!.user.image ?? undefined,
                },
            },
            ...prev,
        ]);
        setComment("");
        setSelectedRating(0);
    };

    const displayStar = hoveredStar || selectedRating;

    return (
        <section className="mt-20">

            {/* ── Section header ──────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                    <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">
                        Customer Feedback
                    </p>
                    <h2 className="text-4xl font-black uppercase text-white font-oswald">
                        Reviews
                    </h2>
                </div>

                {/* Overall rating summary */}
                {numReviews > 0 && (
                    <div className="flex items-center gap-3 bg-neutral-900 border border-white/5 
            rounded-2xl px-5 py-3">
                        <span className="text-3xl font-black text-primary font-oswald">
                            {rating.toFixed(1)}
                        </span>
                        <div>
                            {/* Filled stars */}
                            <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FiStar
                                        key={star}
                                        className={`w-3.5 h-3.5 ${star <= Math.round(rating)
                                                ? "text-primary fill-primary"
                                                : "text-neutral-700"
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className="text-neutral-500 text-xs mt-0.5">
                                {numReviews} {numReviews === 1 ? "review" : "reviews"}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* ── Write review area ───────────────────────────────── */}
            {!session ? (
                // Not logged in
                <div className="flex items-center justify-between p-5 bg-neutral-900 
          border border-white/5 rounded-2xl mb-8">
                    <div>
                        <p className="font-semibold text-white text-sm">Enjoyed this dish?</p>
                        <p className="text-neutral-500 text-xs mt-0.5">Sign in to share your experience</p>
                    </div>
                    <Link
                        href="/login"
                        className="bg-primary hover:bg-white text-black text-xs font-black 
              uppercase tracking-widest px-5 py-2.5 rounded-xl transition-colors font-oswald"
                    >
                        Sign In
                    </Link>
                </div>
            ) : hasReviewed ? (
                // Already reviewed
                <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 
          rounded-2xl mb-8">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <FiStar className="w-4 h-4 text-primary fill-primary" />
                    </div>
                    <div>
                        <p className="text-white text-sm font-semibold">Thanks for your review!</p>
                        <p className="text-neutral-500 text-xs">Your feedback helps others discover great food.</p>
                    </div>
                </div>
            ) : (
                // Review form — matches your dark card style
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-neutral-900 border border-white/5 rounded-3xl p-6 mb-10"
                >
                    <p className="text-xs font-bold uppercase tracking-widest text-primary mb-5">
                        Write a Review
                    </p>

                    {/* Star picker */}
                    <div className="mb-5">
                        <p className="text-neutral-500 text-xs uppercase tracking-widest mb-3">
                            Your Rating
                        </p>
                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onMouseEnter={() => setHoveredStar(star)}
                                    onMouseLeave={() => setHoveredStar(0)}
                                    onClick={() => setSelectedRating(star)}
                                    className="transition-transform hover:scale-110"
                                >
                                    <FiStar
                                        className={`w-8 h-8 transition-colors ${star <= displayStar
                                                ? "text-primary fill-primary"
                                                : "text-neutral-700"
                                            }`}
                                    />
                                </button>
                            ))}
                            {selectedRating > 0 && (
                                <span className="text-neutral-500 text-xs ml-2 uppercase tracking-widest">
                                    {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][selectedRating]}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Comment textarea */}
                    <div className="mb-5">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-neutral-500 text-xs uppercase tracking-widest">
                                Your Experience
                            </p>
                            <span className="text-neutral-700 text-xs">{comment.length}/500</span>
                        </div>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            maxLength={500}
                            rows={4}
                            placeholder="Tell others what you thought about this dish..."
                            className="w-full bg-neutral-800 border border-white/5 rounded-2xl px-4 py-3 
                text-white placeholder-neutral-600 resize-none focus:outline-none 
                focus:border-primary/50 transition-colors text-sm leading-relaxed"
                        />
                    </div>

                    <motion.button
                        onClick={handleSubmit}
                        disabled={submitting}
                        whileTap={{ scale: 0.97 }}
                        className="bg-primary hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed
              text-black font-black uppercase tracking-wider text-xs px-6 py-3 
              rounded-xl transition-colors font-oswald"
                    >
                        {submitting ? "Submitting..." : "Submit Review"}
                    </motion.button>
                </motion.div>
            )}

            {/* ── Reviews list ────────────────────────────────────── */}
            {reviews.length === 0 ? (
                <div className="text-center py-16 border border-white/5 rounded-3xl">
                    <FiMessageSquare className="w-10 h-10 text-neutral-700 mx-auto mb-3" />
                    <p className="text-neutral-600 text-sm uppercase tracking-widest">
                        No reviews yet — be the first!
                    </p>
                </div>
            ) : (
                <AnimatePresence mode="popLayout">
                    <div className="grid sm:grid-cols-2 gap-4">
                        {reviews.map((review, i) => (
                            <motion.div
                                key={review._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <ReviewCard review={review} />
                            </motion.div>
                        ))}
                    </div>
                </AnimatePresence>
            )}
        </section>
    );
}