// Stores delivery addresses linked to a user.
// A user can have multiple saved addresses — one marked as default.

import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAddress extends Document {
    user: mongoose.Types.ObjectId;
    label: string;        // e.g. "Home", "Work", "Other"
    houseNo: string;
    street: string;
    city: string;
    phone: string;
    isDefault: boolean;
    createdAt: Date;
}

const AddressSchema = new Schema<IAddress>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true, // index for fast lookup by user
        },
        label: {
            type: String,
            default: "Home",
            maxlength: [30, "Label too long"],
            trim: true,
        },
        houseNo: {
            type: String,
            required: [true, "House number is required"],
            maxlength: [30, "House number too long"],
            trim: true,
        },
        street: {
            type: String,
            required: [true, "Street address is required"],
            maxlength: [200, "Street address too long"],
            trim: true,
        },
        city: {
            type: String,
            required: [true, "City is required"],
            maxlength: [100, "City name too long"],
            trim: true,
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            match: [/^[0-9+\-\s()]{7,20}$/, "Invalid phone number"],
            trim: true,
        },
        isDefault: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const Address: Model<IAddress> =
    mongoose.models.Address ||
    mongoose.model<IAddress>("Address", AddressSchema);

export default Address;