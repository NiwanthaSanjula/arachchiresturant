"use server"

import z from "zod"
import mongoose from "mongoose";
import { auth } from "../auth";
import { connectDB } from "../db";
import Address from "@/models/Address";

// Validation Schema____________________________________________________________________________________
const addressSchema = z.object({
    label: z.string().min(1).max(30).default("Home"),
    houseNo: z.string().min(1, "House number is required").max(10),
    street: z.string().min(3, "Street address is required").max(200),
    city: z.string().min(2, "City is required").max(100),
    phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, "Invalid phone number"),
});

export type AddresInput = z.infer<typeof addressSchema>;

// Get all addresses for the current user________________________________________________________________
export async function getMyAddresses() {
    const session = await auth();
    if (!session || !mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, data: [] };
    }

    await connectDB();

    const address = await Address.find({ user: session.user.id })
        .sort({ isDefault: -1, createdAt: -1 })
        .lean();

    return {
        success: true,
        data: JSON.parse(JSON.stringify(address))
    };
}


// Save a new address___________________________________________________________________________________
export async function saveAddress(input: AddresInput) {
    const session = await auth();
    if (!session || !mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, message: "Not authenticated or invalid session" };
    }

    const parsed = addressSchema.safeParse(input);
    if (!parsed.success) {
        return {
            success: false,
            message: "Invalid address data",
            errors: z.treeifyError(parsed.error),
        };
    }

    await connectDB();

    // If this is the user's first address, make it default automatically
    const count = await Address.countDocuments({ user: session.user.id });
    const isFirst = count === 0;

    const address = await Address.create({
        user: session.user.id,
        ...parsed.data,
        isDefault: isFirst,
    });

    return {
        success: true,
        message: "Address saved!",
        data: JSON.parse(JSON.stringify(address)),
    };
}

// Set an address as default_____________________________________________________________________________
export async function setDefaultAddress(addressId: string) {
    const session = await auth();
    if (!session || !mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, message: "Not authenticated or invalid session" };
    }

    await connectDB();

    // Remove default from all user's address first
    await Address.updateMany(
        { user: session.user.id },
        { isDefault: false }
    );

    // Set the chosen one as default
    await Address.findOneAndUpdate(
        { _id: addressId, user: session.user.id },
        { isDefault: true }
    );

    return { success: true };
}

// Delete an address______________________________________________________________________________________
export async function deleteAddress(addressId: string) {
    const session = await auth();
    if (!session || !mongoose.Types.ObjectId.isValid(session.user.id)) {
        return { success: false, message: "Not authenticated or invalid session" };
    }

    await connectDB();

    await Address.findByIdAndDelete({
        _id: addressId,
        user: session.user.id,  // Ensure user can only delete their own addresses
    });

    return { success: true };
}