// app/sitemap.ts
// Next.js reads this file and serves it at /sitemap.xml automatically.
// Search engines use this to discover and index your pages.
// We include static pages + all product pages dynamically from MongoDB.

import { MetadataRoute } from "next";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

    // Static pages — always included
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/menu`,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/login`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/register`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.3,
        },
    ];

    // Dynamic product pages — one entry per product
    try {
        await connectDB();

        const products = await Product.find({ available: true })
            .select("_id updatedAt")
            .lean();

        const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
            url: `${baseUrl}/menu/${product._id.toString()}`,
            lastModified: product.updatedAt ?? new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.7,
        }));

        return [...staticRoutes, ...productRoutes];
    } catch {
        // If DB fails during build, just return static routes
        return staticRoutes;
    }
}