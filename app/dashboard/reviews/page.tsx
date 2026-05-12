import { getAllReviews } from "@/lib/actions/admin.actions";
import ReviewsTable from "@/components/dashboard/ReviewsTable";
import Link from "next/link";

interface Props {
    searchParams: Promise<{ page?: string }>;
}

interface ReviewItem {
    _id: string;
    rating: number;
    comment: string;
    isFeatured: boolean;
    createdAt: string;
    user: { name: string; image?: string };
    product: { name: string };
}

export default async function AdminReviewsPage({ searchParams }: Props) {
    const { page: pageParam } = await searchParams;
    const page = Number(pageParam) || 1;

    const { reviews, total, pages } = await getAllReviews(page);

    return (
        <div className="space-y-6 pt-2 max-w-7xl">

            {/* ── Header ── */}
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="text-[10px] text-primary uppercase tracking-[0.4em] font-semibold mb-2 flex items-center gap-2">
                        <span className="h-px w-6 bg-primary inline-block" />
                        Admin
                    </p>
                    <h1
                        className="text-4xl sm:text-5xl font-black text-white uppercase leading-none flex items-baseline gap-3"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Reviews
                        <span className="text-neutral-700 text-2xl">{total}</span>
                    </h1>
                </div>
                <div className="hidden sm:flex items-center gap-2 bg-neutral-900 border border-white/5 rounded-xl px-4 py-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest">
                        {reviews.filter((r: ReviewItem) => r.isFeatured).length} featured
                    </span>
                </div>
            </div>

            {/* ── Table ── */}
            <ReviewsTable reviews={reviews} />

            {/* ── Pagination ── */}
            {pages > 1 && (
                <div className="flex justify-center gap-2 pt-2">
                    {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                        <Link
                            key={p}
                            href={`?page=${p}`}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs
                                        font-black uppercase transition-colors
                                        ${p === page
                                    ? "bg-primary text-black"
                                    : "bg-neutral-900 border border-white/5 text-neutral-500 hover:text-white"
                                }`}
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {p}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}