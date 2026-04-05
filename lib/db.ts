// This file handles the MongoDB database connection using Mongoose.
// We use a global cache trick because Next.js in development mode
// re-runs this file on every hot-reload, which would create 
// hundreds of connections and crash Atlas free tier.

import mongoose from 'mongoose';

// The connection string from .env.local file
const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
    throw new Error(
        "MONGODB_URI is not defined in .env.local file"
    );
}

// We store the connection string on the global object so it survives hot-reloads
declare global {
    var mongooseCache: {
        conn: mongoose.Connection | null;
        promise: Promise<mongoose.Connection> | null;
    };
}

// Initial the cache if it doesn't exist yet
const cached = global.mongooseCache || { conn: null, promise: null };
global.mongooseCache = cached;

// main function to connect to the database
export async function connectDB() {
    // If we already have a connection, return it
    if (cached.conn) {
        return cached.conn;
    }

    // If no connection is in progress, start one
    if (!cached.promise) {
        cached.promise = mongoose
            .connect(MONGODB_URI, { bufferCommands: false, })
            .then((m) => m.connection)
            .catch((err) => {
                cached.promise = null // Reset so next call can retry
                throw err
            })
            ;
    }

    // Wait for the connection to complete
    cached.conn = await cached.promise;
    console.log("✅ MongoDB Connected");
    return cached.conn;
}