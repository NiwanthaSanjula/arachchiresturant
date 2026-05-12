// app/robots.ts
// Served at /robots.txt automatically by Next.js.
// Allows crawlers to index public pages,
// blocks them from private/admin areas.

import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

    return {
        rules: [
            {
                userAgent: "*",
                allow: ["/", "/menu", "/menu/"],
                // Block private user pages and admin dashboard from indexing
                disallow: [
                    "/dashboard/",
                    "/profile",
                    "/cart",
                    "/my-orders",
                    "/order-success",
                    "/api/",
                ],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}