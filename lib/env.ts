// lib/env.ts
// Validates all required environment variables at startup.
// Import this in lib/db.ts and lib/auth.ts so it runs early.
// Fails fast with a clear error instead of a cryptic runtime crash.

function requireEnv(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(
            `❌ Missing required environment variable: ${key}\n` +
            `   Add it to your .env.local file.`
        );
    }
    return value;
}

// All required server-side env vars
export const env = {
    MONGODB_URI: requireEnv("MONGODB_URI"),
    AUTH_SECRET: requireEnv("AUTH_SECRET"),
    NEXTAUTH_URL: requireEnv("NEXTAUTH_URL"),
    STRIPE_SECRET_KEY: requireEnv("STRIPE_SECRET_KEY"),
    STRIPE_WEBHOOK_SECRET: requireEnv("STRIPE_WEBHOOK_SECRET"),
    CLOUDINARY_CLOUD_NAME: requireEnv("CLOUDINARY_CLOUD_NAME"),
    CLOUDINARY_API_KEY: requireEnv("CLOUDINARY_API_KEY"),
    CLOUDINARY_API_SECRET: requireEnv("CLOUDINARY_API_SECRET"),

    // Optional — Google OAuth
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ?? "",
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ?? "",
} as const;