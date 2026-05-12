"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { changePassword } from "@/lib/actions/user.actions";
import { MdLock } from "react-icons/md";
import { FiEye, FiEyeOff } from "react-icons/fi";
import toast from "react-hot-toast";

const schema = z
    .object({
        currentPassword: z.string().min(1, "Required"),
        newPassword: z.string().min(6, "At least 6 characters"),
        confirmPassword: z.string().min(1, "Required"),
    })
    .refine((d) => d.newPassword === d.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

type FormValues = z.infer<typeof schema>;

export default function ChangePassword({ isGoogleUser }: { isGoogleUser: boolean }) {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({ resolver: zodResolver(schema) });

    // Google users have no password — show a message instead of the form
    if (isGoogleUser) {
        return (
            <div className="p-4 bg-neutral-800/50 border border-neutral-700/50 rounded-xl">
                <p className="text-neutral-400 text-sm">
                    Your account uses Google sign-in. Password management is handled by Google.
                </p>
            </div>
        );
    }

    const onSubmit = async (data: FormValues) => {
        const result = await changePassword({
            currentPassword: data.currentPassword,
            newPassword: data.newPassword,
        });

        if (result.success) {
            toast.success(result.message);
            reset();
        } else {
            toast.error(result.message);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Current password */}
            <div>
                <div className="flex items-center gap-2 mb-1.5">
                    <MdLock size={18} className="text-primary" />
                    <label className="text-sm font-medium">Current Password</label>
                </div>
                <div className="relative">
                    <input
                        {...register("currentPassword")}
                        type={showCurrent ? "text" : "password"}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-xl 
              px-4 py-3 pr-12 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                    <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
                        {showCurrent ? <FiEyeOff /> : <FiEye />}
                    </button>
                </div>
                {errors.currentPassword && (
                    <p className="text-sm text-red-400 mt-1">{errors.currentPassword.message}</p>
                )}
            </div>

            {/* New password */}
            <div>
                <div className="flex items-center gap-2 mb-1.5">
                    <MdLock size={18} className="text-primary" />
                    <label className="text-sm font-medium">New Password</label>
                </div>
                <div className="relative">
                    <input
                        {...register("newPassword")}
                        type={showNew ? "text" : "password"}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-xl 
              px-4 py-3 pr-12 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                    <button type="button" onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
                        {showNew ? <FiEyeOff /> : <FiEye />}
                    </button>
                </div>
                {errors.newPassword && (
                    <p className="text-sm text-red-400 mt-1">{errors.newPassword.message}</p>
                )}
            </div>

            {/* Confirm new password */}
            <div>
                <div className="flex items-center gap-2 mb-1.5">
                    <MdLock size={18} className="text-primary" />
                    <label className="text-sm font-medium">Confirm New Password</label>
                </div>
                <input
                    {...register("confirmPassword")}
                    type="password"
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-xl 
            px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                />
                {errors.confirmPassword && (
                    <p className="text-sm text-red-400 mt-1">{errors.confirmPassword.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary/75 disabled:opacity-50 
          text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
                {isSubmitting ? "Updating..." : "Update Password"}
            </button>
        </form>
    );
}