// components/home/TestimonialsSection.tsx
// Two-row infinite marquee of featured reviews pulled from MongoDB.
// Row 1 scrolls left, Row 2 scrolls right.

import { getFeaturedReviews } from "@/lib/actions/review.actions";
import { IReviewClient } from "@/types/review";
import Image from "next/image";
import { FiUser } from "react-icons/fi";

function StarRow({ rating }: { rating: number }) {
    return (
        <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg
                    key={i}
                    className={`w-3 h-3 ${i < rating ? "text-primary fill-primary" : "text-neutral-700 fill-neutral-700"}`}
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

function TestimonialCard({ review }: { review: IReviewClient }) {
    return (
        <div className="mx-3 w-80 sm:w-96 shrink-0 bg-neutral-900 border border-white/5
                        hover:border-primary/25 rounded-2xl p-4 transition-colors duration-300 group">

            {/* Quote mark */}
            <div
                className="text-4xl leading-none text-primary/20 font-black mb-2 select-none"
                style={{ fontFamily: "'Oswald', sans-serif" }}
            >
                &quot;
            </div>

            {/* Review text */}
            <p className="text-neutral-400 text-sm leading-relaxed line-clamp-3 mb-2">
                {review.comment}
            </p>

            {/* Footer: user + stars */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
                <div className="flex items-center gap-3 min-w-0">
                    {/* Avatar */}
                    <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-neutral-800 border border-white/8 shrink-0">
                        {review.user.image ? (
                            <Image
                                src={review.user.image}
                                alt={review.user.name}
                                fill
                                className="object-cover"
                                sizes="36px"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <FiUser className="w-4 h-4 text-neutral-600" />
                            </div>
                        )}
                    </div>
                    <p
                        className="font-black uppercase text-white text-xs truncate"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        {review.user.name}
                    </p>
                </div>
                <StarRow rating={review.rating} />
            </div>
        </div>
    );
}

export default async function TestimonialsSection() {
    const { data: reviews } = await getFeaturedReviews();

    if (!reviews || reviews.length < 2) return null;

    const mid = Math.ceil(reviews.length / 2);
    const row1 = reviews.slice(0, mid);
    const row2 = reviews.slice(mid);

    return (
        <section className="relative w-full self-stretch bg-neutral-950 py-16 md:py-24 overflow-hidden">

            {/* Amber glow */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                            w-[500px] h-[300px] bg-primary/6 rounded-full blur-[80px]" />

            {/* ── Header ── */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 mb-12 md:mb-16
                            flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                    <p className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-3">
                        <span className="h-px w-8 bg-primary inline-block" />
                        Reviews
                    </p>
                    <h2
                        className="text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] text-white"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        What Guests <br />
                        <span className="text-primary italic">Are Saying</span>
                    </h2>
                </div>
                <p className="text-neutral-500 text-sm max-w-xs sm:text-right leading-relaxed">
                    Real reviews from real food lovers who&apos;ve dined with us.
                </p>
            </div>

            {/* ── Row 1 — scrolls left ── */}
            <div className="max-w-7xl mx-auto relative w-full overflow-hidden mb-4">
                <div className="absolute left-0 top-0 h-full w-32 z-10 pointer-events-none
                                bg-linear-to-r from-neutral-950 to-transparent" />
                <div className="flex animate-marquee">
                    {[...row1, ...row1].map((review, i) => (
                        <TestimonialCard key={i} review={review} />
                    ))}
                </div>
                <div className="absolute right-0 top-0 h-full w-32 z-10 pointer-events-none
                                bg-linear-to-l from-neutral-950 to-transparent" />
            </div>

            {/* ── Row 2 — scrolls right ── */}
            <div className="max-w-7xl mx-auto relative w-full overflow-hidden">
                <div className="absolute left-0 top-0 h-full w-32 z-10 pointer-events-none
                                bg-linear-to-r from-neutral-950 to-transparent" />
                <div className="flex animate-marquee-reverse">
                    {[...row2, ...row2].map((review, i) => (
                        <TestimonialCard key={i} review={review} />
                    ))}
                </div>
                <div className="absolute right-0 top-0 h-full w-32 z-10 pointer-events-none
                                bg-linear-to-l from-neutral-950 to-transparent" />
            </div>
        </section>
    );
}