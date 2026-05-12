"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { updateProfile } from "@/lib/actions/user.actions";
import { MdPerson, MdPhone } from "react-icons/md";
import toast from "react-hot-toast";

const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(50),
    phone: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
    initialName: string;
    initialPhone: string;
}

export default function ProfileForm({ initialName, initialPhone }: Props) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isDirty },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { name: initialName, phone: initialPhone },
    });

    const onSubmit = async (data: FormValues) => {
        const result = await updateProfile(data);
        if (result.success) {
            toast.success(result.message);
        } else {
            toast.error(result.message);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
                <div className="flex items-center gap-2 mb-1.5">
                    <MdPerson size={18} className="text-primary" />
                    <label className="text-sm font-medium">Full Name</label>
                </div>
                <input
                    {...register("name")}
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-xl 
            px-4 py-3 text-white placeholder-neutral-500 focus:outline-none 
            focus:border-primary transition-colors"
                />
                {errors.name && (
                    <p className="text-sm text-red-400 mt-1">{errors.name.message}</p>
                )}
            </div>

            {/* Phone */}
            <div>
                <div className="flex items-center gap-2 mb-1.5">
                    <MdPhone size={18} className="text-primary" />
                    <label className="text-sm font-medium">Phone Number</label>
                </div>
                <input
                    {...register("phone")}
                    placeholder="+1 234 567 8900"
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-xl 
            px-4 py-3 text-white placeholder-neutral-500 focus:outline-none 
            focus:border-primary transition-colors"
                />
                {errors.phone && (
                    <p className="text-sm text-red-400 mt-1">{errors.phone.message}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting || !isDirty}
                className="bg-primary hover:bg-primary/75 disabled:opacity-50 
          disabled:cursor-not-allowed text-white font-semibold px-6 py-3 
          rounded-xl transition-colors"
            >
                {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
        </form>
    );
}