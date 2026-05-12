import mongoose, { Schema, Document, Model } from "mongoose";

export interface IReview extends Document {
    user: mongoose.Types.ObjectId;
    product: mongoose.Types.ObjectId;
    rating: number;          // 1–5
    comment: string;
    isFeatured: boolean;     // shows on homepage testimonials when true
    createdAt: Date;
}

const ReviewSchema = new Schema<IReview>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        product: {
            type: Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        rating: {
            type: Number,
            required: [true, "Rating is required"],
            min: [1, "Rating must be at least 1"],
            max: [5, "Rating cannot exceed 5"],
        },
        comment: {
            type: String,
            required: [true, "Review comment is required"],
            trim: true,
            minlength: [10, "Review must be at least 10 characters"],
            maxlength: [500, "Review cannot exceed 500 characters"],
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

// Prevents a user from reviewing the same product twice
// MongoDB throws a duplicate key error if they try
ReviewSchema.index({ user: 1, product: 1 }, { unique: true })

// Fast lookup when fetching all reviews for a product page
ReviewSchema.index({ product: 1, createdAt: -1 });

// Fast lookup for homepage featured reviews
ReviewSchema.index({ isFeatured: 1 });

const Review: Model<IReview> =
    mongoose.models.Review || mongoose.model<IReview>("Review", ReviewSchema);

export default Review