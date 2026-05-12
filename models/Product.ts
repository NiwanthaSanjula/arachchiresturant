import mongoose, { Model, Schema, Document } from "mongoose";
import { FOOD_CATEGORIES } from "@/lib/constants";

export interface IProduct extends Document {
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice?: number;
    category: string;
    image: string;
    portion: number;
    isFeatured: boolean;
    rating: number;
    numReviews: number;
    salesCount: number;
    available: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
            maxlength: [100, "Name cannot exceed 100 characters"],
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            minlength: [100, "Description must be at least 100 characters"]
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0, "Price cannot be negative"]
        },
        discountPrice: {
            type: Number,
            default: 0,
            validate: {
                validator: function (value: number) {
                    return value <= (this as unknown as { price: number }).price;
                },
                message: "Discount price must be less than or equal to the original price"
            }
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            enum: {
                values: FOOD_CATEGORIES,
                message: "Category must be one of the following: " + FOOD_CATEGORIES.join(", ")
            }
        },
        image: {
            type: String,
            required: [true, "Product image is required"],
            // This will be a Cloudinary URL like:
            // https://res.cloudinary.com/yourcloud/image/upload/v123/foodorder/abc.jpg
        },
        portion: {
            type: Number,
            default: 1,
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        numReviews: {
            type: Number,
            default: 0,
        },
        salesCount: {
            type: Number,
            default: 0,
            min: 0,
            // Incremented every time an order containing this product is placed
        },
        available: {
            type: Boolean,
            default: true, // New products are available by default
        },
    },
    { timestamps: true }
);

ProductSchema.index({ name: "text", description: "text" });
ProductSchema.index({ category: 1 });

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;