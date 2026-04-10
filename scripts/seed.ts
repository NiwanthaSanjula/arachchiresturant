"use server"

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("❌ MONGODB_URI not found in .env.local");
    process.exit(1);
}

// ── Sample products with Portion as a NUMBER ────────────────────────────────
// Here, 1 = Small/Single, 2 = Regular/Medium, 3 = Large/Full
const sampleProducts = [
    {
        name: "Classic Cheeseburger",
        slug: "classic-cheeseburger",
        description: "Juicy beef patty with cheddar cheese, lettuce, tomato, pickles, and our special sauce on a brioche bun.",
        price: 12.99,
        discountPrice: 0,
        category: "Burger",
        portion: 1,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        isFeatured: true,
        rating: 4.5,
        numReviews: 128,
        available: true,
    },
    {
        name: "Margherita Pizza",
        slug: "margherita-pizza",
        description: "Classic Neapolitan pizza with San Marzano tomato sauce, fresh buffalo mozzarella, and fragrant basil leaves.",
        price: 14.99,
        discountPrice: 0,
        category: "Pizza",
        portion: 2,
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600",
        isFeatured: true,
        rating: 4.7,
        numReviews: 95,
        available: true,
    },
    {
        name: "Spaghetti Carbonara",
        slug: "spaghetti-carbonara",
        description: "Traditional Roman pasta prepared with crispy pancetta, farm-fresh eggs, and aged Pecorino Romano.",
        price: 13.99,
        discountPrice: 11.99,
        category: "Pasta",
        portion: 1,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600",
        isFeatured: false,
        rating: 4.6,
        numReviews: 74,
        available: true,
    },
    {
        name: "Chicken Kottu",
        slug: "chicken-kottu",
        description: "Sri Lankan street food classic made with shredded roti, tender chicken, vegetables, and aromatic spices.",
        price: 10.99,
        discountPrice: 0,
        category: "Kottu",
        portion: 3,
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600",
        isFeatured: true,
        rating: 4.8,
        numReviews: 210,
        available: true,
    },
    {
        name: "Caesar Salad",
        slug: "caesar-salad",
        description: "Crisp romaine lettuce hearts, shaved Parmigiano-Reggiano, house-made croutons, and signature Caesar dressing.",
        price: 9.99,
        discountPrice: 0,
        category: "Salad",
        portion: 1,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600",
        isFeatured: false,
        rating: 4.3,
        numReviews: 56,
        available: true,
    },
    {
        name: "Egg Fried Rice",
        slug: "egg-fried-rice",
        description: "Wok-tossed jasmine rice with scrambled eggs, spring onions, carrots, peas, and savory soy sauce.",
        price: 8.99,
        discountPrice: 7.99,
        category: "Rice",
        portion: 3,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
        isFeatured: false,
        rating: 4.2,
        numReviews: 43,
        available: true,
    },
    {
        name: "Chocolate Lava Cake",
        slug: "chocolate-lava-cake",
        description: "Warm, decadent dark chocolate cake with a gloriously gooey molten center. Served with vanilla ice cream.",
        price: 7.99,
        discountPrice: 0,
        category: "Dessert",
        portion: 1,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600",
        isFeatured: false,
        rating: 4.9,
        numReviews: 167,
        available: true,
    },
    {
        name: "Fresh Lemonade",
        slug: "fresh-lemonade",
        description: "Hand-squeezed fresh lemons blended with pure cane sugar, sparkling water, and fresh mint.",
        price: 4.99,
        discountPrice: 0,
        category: "Drinks",
        portion: 2,
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600",
        isFeatured: false,
        rating: 4.4,
        numReviews: 38,
        available: true,
    },
    {
        name: "Pad Thai Noodles",
        slug: "pad-thai-noodles",
        description: "Classic Thai street noodles stir-fried with rice noodles, tiger prawns, tofu, and tangy tamarind sauce.",
        price: 13.49,
        discountPrice: 0,
        category: "Noodle",
        portion: 1,
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600",
        isFeatured: true,
        rating: 4.6,
        numReviews: 89,
        available: true,
    },
];

// ── Schema with Portion as a NUMBER ─────────────────────────────────────────
const ProductSchema = new mongoose.Schema(
    {
        name: String,
        slug: { type: String, unique: true },
        description: String,
        price: Number,
        discountPrice: { type: Number, default: 0 },
        category: String,
        portion: { type: Number, default: 1 }, // Changed to Number
        image: String,
        isFeatured: { type: Boolean, default: false },
        rating: { type: Number, default: 0 },
        numReviews: { type: Number, default: 0 },
        available: { type: Boolean, default: true },
    },
    { timestamps: true }
);

async function seed() {
    console.log("🌱 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI as string);
    console.log("✅ Connected");

    const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

    // To prevent duplicate keys (slug), we delete existing ones first
    console.log("🗑️  Cleaning existing products...");
    await Product.deleteMany({});

    await Product.insertMany(sampleProducts);
    console.log(`✅ Seeded ${sampleProducts.length} products successfully!`);

    await mongoose.disconnect();
    process.exit(0);
}

seed().catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
});