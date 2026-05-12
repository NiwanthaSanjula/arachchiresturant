import Image from "next/image";
import { FiStar, FiUser } from "react-icons/fi";
import { IReviewClient } from "@/types/review";

export default function ReviewCard({ review }: { review: IReviewClient }) {
    const date = new Date(review.createdAt).toLocaleDateString("en-US", {
        year: "numeric", month: "short", day: "numeric",
    });

    return (
        <div className="bg-neutral-900 border border-white/5 rounded-2xl p-5 
      hover:border-white/10 transition-colors">

            {/* User row */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="relative w-9 h-9 rounded-full overflow-hidden bg-neutral-800 shrink-0">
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
                    <div>
                        <p className="text-white text-sm font-semibold leading-tight">
                            {review.user.name}
                        </p>
                        <p className="text-neutral-600 text-[10px] uppercase tracking-widest mt-0.5">
                            {date}
                        </p>
                    </div>
                </div>

                {/* Star rating */}
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <FiStar
                            key={star}
                            className={`w-3.5 h-3.5 ${star <= review.rating
                                    ? "text-primary fill-primary"
                                    : "text-neutral-700"
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* Comment */}
            <p className="text-neutral-400 text-sm leading-relaxed">
                {review.comment}
            </p>
        </div>
    );
}