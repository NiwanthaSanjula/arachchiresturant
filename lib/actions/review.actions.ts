"use server";

import z from "zod";
import { auth } from "../auth";
import mongoose from "mongoose";
import { connectDB } from "../db";
import Review from "@/models/Review";
import Product from "@/models/Product";

const reviewSchema = z.object({
    productId: z.string().min(1),
    rating: z.number().int().min(1).max(5),
    comment: z.string().min(10, "Review must be at least 10 characters").max(500),
});

// Add a review_________________________________________________________________________________________
export async function addReview(input: {
    productId: string;
    rating: number;
    comment: string;
}) {
    const session = await auth();
    if (!session) return { success: false, message: "Please log in to leave a review" };

    if (!mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, message: "Invalid session. Please sign in again." };
    }

    const parsed = reviewSchema.safeParse(input);
    if (!parsed.success) {
        return {
            success: false,
            message: parsed.error.issues[0].message,
        };
    }

    const { productId, rating, comment } = parsed.data;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
        return { success: false, message: "Invalid product" };
    }

    try {
        await connectDB();

        // Check if user already reviewed this product
        const existing = await Review.findOne({
            user: session.user.id,
            product: productId,
        });

        if (existing) {
            return { success: false, message: "You have already reviewed this product" };
        }

        // Create the review
        await Review.create({
            user: session.user.id,
            product: productId,
            rating,
            comment,
        });

        // Update the product's average rating and review count
        // This keeps rating data on the product doc for fast display
        // without needing to aggregate reviews every time
        const stats = await Review.aggregate([
            { $match: { product: new mongoose.Types.ObjectId(productId) } },
            {
                $group: {
                    _id: "$product",
                    avgRating: { $avg: "$rating" },
                    numReviews: { $sum: 1 },
                },
            },
        ]);

        if (stats.length > 0) {
            await Product.findByIdAndUpdate(productId, {
                rating: Math.round(stats[0].avgRating * 10) / 10, // round to 1 decimal
                numReviews: stats[0].numReviews,
            });
        }

        return { success: true, message: "Review submitted!" };
    } catch (error) {
        // Duplicate key error — user already reviewed (race condition safety net)
        if (error instanceof Error && "code" in error && error.code === 11000) {
            return { success: false, message: "You have already reviewed this product" };
        }
        console.error("[addReview] error:", error);
        return { success: false, message: "Failed to submit review" };
    }
}

// Get all reviews for a product________________________________________________________________________
export async function getProductReviews(productId: string) {
    if (!mongoose.Types.ObjectId.isValid(productId)) {
        return { success: false, data: [] };
    }

    try {
        await connectDB();

        const reviews = await Review.find({ product: productId })
            .populate("user", "name image") // only fetch name and image from User
            .sort({ createdAt: -1 })
            .lean();

        return {
            success: true,
            data: JSON.parse(JSON.stringify(reviews)),
        };
    } catch (error) {
        console.error("[getProductReviews] error:", error);
        return { success: false, data: [] };
    }
}

// Get featured reviews for homepage_____________________________________________________________________
// Returns up to 8 featured reviews randomly so the homepage feels fresh
export async function getFeaturedReviews() {
    try {
        await connectDB();

        const reviews = await Review.aggregate([
            { $match: { isFeatured: true } },
            { $sample: { size: 8 } },          // MongoDB random sample
            {
                $lookup: {                         // manual populate in aggregation
                    from: "users",
                    localField: "user",
                    foreignField: "_id",
                    as: "user",
                },
            },
            { $unwind: "$user" },
            {
                $project: {                        // only return fields we need
                    rating: 1,
                    comment: 1,
                    createdAt: 1,
                    "user._id": 1,
                    "user.name": 1,
                    "user.image": 1,
                },
            },
        ]);

        return {
            success: true,
            data: JSON.parse(JSON.stringify(reviews)),
        };
    } catch (error) {
        console.error("[getFeaturedReviews] error:", error);
        return { success: false, data: [] };
    }
}

// Check if current user already reviewed a product_______________________________________________________
// Used to hide the review form if they already submitted one
export async function getUserReviewForProduct(productId: string) {
    const session = await auth();
    if (!session) return { hasReviewed: false };

    if (
        !mongoose.Types.ObjectId.isValid(productId) ||
        !mongoose.Types.ObjectId.isValid(session.user.id)
    ) {
        return { hasReviewed: false };
    }

    await connectDB();

    const review = await Review.findOne({
        user: session.user.id,
        product: productId,
    }).lean();

    return { hasReviewed: !!review };
}