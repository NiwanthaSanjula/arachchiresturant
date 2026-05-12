"use client";

// Reusable star rating component.
// mode="display" → shows filled/empty stars (read only)
// mode="input"   → interactive clickable stars for the review form

import { useState } from "react";

interface Props {
    value: number;
    max?: number;
    mode?: "display" | "input";
    onChange?: (val: number) => void;
    size?: "sm" | "md" | "lg";
}

const SIZE = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };

export default function StarRating({
    value,
    max = 5,
    mode = "display",
    onChange,
    size = "md",
}: Props) {
    const [hovered, setHovered] = useState(0);
    const display = mode === "input" ? (hovered || value) : value;

    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: max }).map((_, i) => {
                const filled = i + 1 <= display;
                return (
                    <svg
                        key={i}
                        className={`${SIZE[size]} transition-colors ${filled ? "text-yellow-400" : "text-neutral-600"
                            } ${mode === "input" ? "cursor-pointer" : ""}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        onMouseEnter={() => mode === "input" && setHovered(i + 1)}
                        onMouseLeave={() => mode === "input" && setHovered(0)}
                        onClick={() => mode === "input" && onChange?.(i + 1)}
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                );
            })}
        </div>
    );
}