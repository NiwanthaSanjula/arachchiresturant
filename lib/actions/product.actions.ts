"use server"

import Product from "@/models/Product";
import { connectDB } from "../db";
import mongoose from "mongoose";

export interface ProductFilters {
    category?: string;
    search?: string;
    sort?: string;
}

// Get all products ( with optional filters ) __________________________________________________________
// Called by menu page - run on the server, queries MongoDB directly
export async function getProducts(filters: ProductFilters = {}) {
    try {
        await connectDB();

        const { category, search, sort } = filters;

        // Build query dynamically - only add filters were actually passed
        const query: {
            available: boolean;
            category?: string;
            $text?: { $search: string };
        } = { available: true };

        if (category && category !== "All") {
            query.category = category;
        }

        if (search?.trim()) {
            // MongoFb text search - works because we added text index in Product schema
            // Search both name and description fields
            query.$text = { $search: search.trim() };
        }

        // Sort options map - default is newest first
        const sortMap: Record<string, Record<string, 1 | -1>> = {
            price_asc: { price: 1 },
            price_desc: { price: -1 },
            name: { name: 1 },
            newest: { createdAt: -1 }
        };

        const products = await Product.find(query)
            .sort(sortMap[sort ?? "newest"] ?? { createdAt: -1 })
            .lean(); // .lean() returns plain JS objects — faster than full Mongoose documents

        // JSON stringyfy/parse strips Mongoose internals ( like ObjectIId, data objects)
        // so the data is safe to pass from the server component -> Client component
        return {
            success: true,
            data: JSON.parse(JSON.stringify(products)),
        };

    } catch {
        return {
            success: false,
            data: []
        };
    }
}

// Get a single product by Id___________________________________________________________________________
export async function getProductById(id: string) {
    try {
        // Validate id format before hit the DB
        // An invalid objectId would cause Mongoose to throw a CastError
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return { success: false, data: null }
        }

        await connectDB();

        const product = await Product.findById(id).lean();

        if (!product) {
            return { success: false, data: null }
        }

        return {
            success: true,
            data: JSON.parse(JSON.stringify(product)),
        };

    } catch (error) {
        console.error("[getProductById] error: ", error);
        return { success: false, data: null }

    }
}