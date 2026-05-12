"use server";

import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { z } from "zod";

const profileSchema = z.object({
    name: z.string().min(2).max(50).trim(),
    phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, "Invalid phone number").optional().or(z.literal("")),
});

const passwordSchema = z.object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(6, "New password must be at least 6 characters"),
});

// Get current user profile________________________________________________________________________________
export async function getMyProfile() {
    const session = await auth();
    if (!session) return { success: false, data: null };

    if (!mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, data: null };
    }

    await connectDB();

    const user = await User.findById(session.user.id)
        .select("-password") // never return password
        .lean();

    if (!user) return { success: false, data: null };

    return {
        success: true,
        data: JSON.parse(JSON.stringify(user)),
    };
}

// ── Update profile name + phone ───────────────────────────────────────────────
export async function updateProfile(input: { name: string; phone?: string }) {
    const session = await auth();
    if (!session) return { success: false, message: "Not authenticated" };

    if (!mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, message: "Invalid session" };
    }

    const parsed = profileSchema.safeParse(input);
    if (!parsed.success) {
        return {
            success: false,
            message: parsed.error.issues[0].message,
        };
    }

    await connectDB();

    await User.findByIdAndUpdate(session.user.id, {
        name: parsed.data.name,
        phone: parsed.data.phone || "",
    });

    return { success: true, message: "Profile updated!" };
}

// ── Change password ───────────────────────────────────────────────────────────
export async function changePassword(input: {
    currentPassword: string;
    newPassword: string;
}) {
    const session = await auth();
    if (!session) return { success: false, message: "Not authenticated" };

    if (!mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, message: "Invalid session" };
    }

    const parsed = passwordSchema.safeParse(input);
    if (!parsed.success) {
        return { success: false, message: parsed.error.issues[0].message };
    }

    await connectDB();

    // Fetch user with password (it's hidden by default via select:false)
    const user = await User.findById(session.user.id).select("+password");

    if (!user) return { success: false, message: "User not found" };

    // Google OAuth users have no password — block this for them
    if (!user.password) {
        return {
            success: false,
            message: "Password change is not available for Google accounts",
        };
    }

    const isCorrect = await bcrypt.compare(input.currentPassword, user.password);
    if (!isCorrect) {
        return { success: false, message: "Current password is incorrect" };
    }

    // Don't allow reusing the same password
    const isSame = await bcrypt.compare(input.newPassword, user.password);
    if (isSame) {
        return { success: false, message: "New password must be different" };
    }

    const hashed = await bcrypt.hash(input.newPassword, 12);
    await User.findByIdAndUpdate(session.user.id, { password: hashed });

    return { success: true, message: "Password changed successfully!" };
}