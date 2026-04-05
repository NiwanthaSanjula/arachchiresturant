// Define the shape of the User document in MongoDB.
// Mongoose use this schema to validate data before saving.

import mongoose, { Schema, Document, Model } from "mongoose";

// Typescript interface - Describe what a User object looks like
export interface IUser extends Document {
    name: string;
    email: string;
    password?: string; // google logins has no pw
    role: 'user' | 'admin';
    address?: string;
    phone?: string;
    image?: string;
    createdAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxlength: [50, "Name cannot exceed 50 charaters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
        },
        password: {
            type: String,
            minlength: [6, "Password must be at least 6 characters"],
            select: false,
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        address: {
            type: String,
            maxlength: [300, "Address in too long"],
        },
        phone: {
            type: String,
            match: [/^[0-9+\-\s()]{7,20}$/, "Invalid phone number format"],
        },
        image: String
    },
    {
        timestamps: true,
    }
);

// Prevent model re-compilation during Next.js hot-reloads
// mongoose.models.User checks if the model already exists before creating a new one
const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;