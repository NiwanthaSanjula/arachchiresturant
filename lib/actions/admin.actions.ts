"use server";

import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import Review from "@/models/Review";
import mongoose from "mongoose";
import { z } from "zod";

// ── Auth guard helper ─────────────────────────────────────────────────────────
// Every admin action calls this first — if not admin, throw immediately
async function requireAdmin() {
    const session = await auth();
    if (!session || session.user.role !== "admin") {
        throw new Error("Unauthorized — admin access required");
    }
    return session;
}

// ─────────────────────────────────────────────────────────────────────────────
// STATS
// ─────────────────────────────────────────────────────────────────────────────
export async function getDashboardStats() {
    await requireAdmin();
    await connectDB();

    // Run all counts in parallel for speed
    const [
        totalOrders,
        totalUsers,
        totalProducts,
        revenueData,
        recentOrders,
        ordersByStatus,
    ] = await Promise.all([
        Order.countDocuments(),
        User.countDocuments(),
        Product.countDocuments(),

        // Sum of all paid order totals
        Order.aggregate([
            { $match: { paymentStatus: "paid" } },
            { $group: { _id: null, total: { $sum: "$total" } } },
        ]),

        // Last 5 orders with user info
        Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("user", "name email")
            .lean(),

        // Count orders grouped by status (for a quick overview)
        Order.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } },
        ]),
    ]);

    const totalRevenue = revenueData[0]?.total ?? 0;

    return {
        totalOrders,
        totalUsers,
        totalProducts,
        totalRevenue,
        recentOrders: JSON.parse(JSON.stringify(recentOrders)),
        ordersByStatus: JSON.parse(JSON.stringify(ordersByStatus)),
    };
}

// Monthly revenue for the last 6 months — used by the Recharts line chart
export async function getRevenueChart() {
    await requireAdmin();
    await connectDB();

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const data = await Order.aggregate([
        {
            $match: {
                paymentStatus: "paid",
                createdAt: { $gte: sixMonthsAgo },
            },
        },
        {
            // Group by year + month
            $group: {
                _id: {
                    year: { $year: "$createdAt" },
                    month: { $month: "$createdAt" },
                },
                revenue: { $sum: "$total" },
                orders: { $sum: 1 },
            },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    // Format for Recharts — { month: "Jan", revenue: 1234, orders: 5 }
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    return data.map((d) => ({
        month: months[d._id.month - 1],
        revenue: Math.round(d.revenue),
        orders: d.orders,
    }));
}

// ─────────────────────────────────────────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────────────────────────────────────────

export async function getAllOrders(page = 1, status?: string) {
    await requireAdmin();
    await connectDB();

    const LIMIT = 20;
    const query = status && status !== "all" ? { status } : {};

    const [orders, total] = await Promise.all([
        Order.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * LIMIT)
            .limit(LIMIT)
            .populate("user", "name email")
            .lean(),
        Order.countDocuments(query),
    ]);

    return {
        orders: JSON.parse(JSON.stringify(orders)),
        total,
        pages: Math.ceil(total / LIMIT),
    };
}

export async function updateOrderStatus(orderId: string, status: string) {
    await requireAdmin();

    const validStatuses = ["pending", "preparing", "delivered", "cancelled"];
    if (!validStatuses.includes(status)) {
        return { success: false, message: "Invalid status" };
    }

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
        return { success: false, message: "Invalid order ID" };
    }

    await connectDB();

    await Order.findByIdAndUpdate(orderId, { status });
    return { success: true };
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────────────────────────────────────

const productSchema = z.object({
    name: z.string().min(2).max(100).trim(),
    slug: z.string().min(2).max(120).trim().toLowerCase(),
    description: z.string().min(100, "Description must be at least 100 characters"),
    price: z.number().positive(),
    discountPrice: z.number().min(0).default(0),
    category: z.string().min(1),
    image: z.string().url("Image must be a valid URL"),
    portion: z.number().int().positive().default(1),
    isFeatured: z.boolean().default(false),
    available: z.boolean().default(true),
});

export type ProductFormInput = z.infer<typeof productSchema>;

export async function getAllProducts(page = 1, search?: string) {
    await requireAdmin();
    await connectDB();

    const LIMIT = 15;
    const query = search
        ? {
            $or: [
                { name: { $regex: search, $options: "i" } },
                { category: { $regex: search, $options: "i" } },
            ]
        }
        : {};

    const [products, total] = await Promise.all([
        Product.find(query)
            .sort({ createdAt: -1 })
            .skip((page - 1) * LIMIT)
            .limit(LIMIT)
            .lean(),
        Product.countDocuments(query),
    ]);

    return {
        products: JSON.parse(JSON.stringify(products)),
        total,
        pages: Math.ceil(total / LIMIT),
    };
}

export async function createProduct(data: ProductFormInput) {
    await requireAdmin();

    const parsed = productSchema.safeParse(data);
    if (!parsed.success) {
        return { success: false, message: parsed.error.issues[0].message };
    }

    await connectDB();

    // Check slug uniqueness
    const existing = await Product.findOne({ slug: parsed.data.slug });
    if (existing) {
        return { success: false, message: "A product with this slug already exists" };
    }

    await Product.create(parsed.data);
    return { success: true, message: "Product created!" };
}

export async function updateProduct(id: string, data: ProductFormInput) {
    await requireAdmin();

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return { success: false, message: "Invalid product ID" };
    }

    const parsed = productSchema.safeParse(data);
    if (!parsed.success) {
        return { success: false, message: parsed.error.issues[0].message };
    }

    await connectDB();

    // Check slug uniqueness — exclude current product
    const slugConflict = await Product.findOne({
        slug: parsed.data.slug,
        _id: { $ne: id },
    });
    if (slugConflict) {
        return { success: false, message: "Another product already uses this slug" };
    }

    await Product.findByIdAndUpdate(id, parsed.data);
    return { success: true, message: "Product updated!" };
}

export async function deleteProduct(id: string) {
    await requireAdmin();

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return { success: false, message: "Invalid product ID" };
    }

    await connectDB();
    await Product.findByIdAndDelete(id);

    // Also remove all reviews for this product
    await Review.deleteMany({ product: id });

    return { success: true, message: "Product deleted!" };
}

export async function toggleProductAvailability(id: string, available: boolean) {
    await requireAdmin();
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return { success: false, message: "Invalid product ID" };
    }
    await connectDB();
    await Product.findByIdAndUpdate(id, { available });
    return { success: true };
}

// ─────────────────────────────────────────────────────────────────────────────
// USERS
// ─────────────────────────────────────────────────────────────────────────────

export async function getAllUsers(page = 1, search?: string) {
    await requireAdmin();
    await connectDB();

    const LIMIT = 20;
    const query = search
        ? {
            $or: [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ]
        }
        : {};

    const [users, total] = await Promise.all([
        User.find(query)
            .select("-password")
            .sort({ createdAt: -1 })
            .skip((page - 1) * LIMIT)
            .limit(LIMIT)
            .lean(),
        User.countDocuments(query),
    ]);

    return {
        users: JSON.parse(JSON.stringify(users)),
        total,
        pages: Math.ceil(total / LIMIT),
    };
}

export async function toggleUserRole(userId: string, currentRole: string) {
    await requireAdmin();

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        return { success: false, message: "Invalid user ID" };
    }

    await connectDB();

    const newRole = currentRole === "admin" ? "user" : "admin";
    await User.findByIdAndUpdate(userId, { role: newRole });
    return { success: true, newRole };
}

export async function deleteUser(userId: string) {
    await requireAdmin();

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        return { success: false, message: "Invalid user ID" };
    }

    await connectDB();

    // Remove user's orders, reviews, and addresses too
    await Promise.all([
        User.findByIdAndDelete(userId),
        Order.deleteMany({ user: userId }),
        Review.deleteMany({ user: userId }),
    ]);

    return { success: true, message: "User deleted" };
}

// ─────────────────────────────────────────────────────────────────────────────
// REVIEWS — admin can toggle featured
// ─────────────────────────────────────────────────────────────────────────────

export async function getAllReviews(page = 1) {
    await requireAdmin();
    await connectDB();

    const LIMIT = 20;
    const [reviews, total] = await Promise.all([
        Review.find()
            .sort({ createdAt: -1 })
            .skip((page - 1) * LIMIT)
            .limit(LIMIT)
            .populate("user", "name image")
            .populate("product", "name")
            .lean(),
        Review.countDocuments(),
    ]);

    return {
        reviews: JSON.parse(JSON.stringify(reviews)),
        total,
        pages: Math.ceil(total / LIMIT),
    };
}

export async function toggleReviewFeatured(reviewId: string, featured: boolean) {
    await requireAdmin();
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
        return { success: false, message: "Invalid review ID" };
    }
    await connectDB();
    await Review.findByIdAndUpdate(reviewId, { isFeatured: featured });
    return { success: true };
}