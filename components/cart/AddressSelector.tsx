"use client";

// Lets the user pick a saved address OR type a new one.
// Called from the cart page before placing order.

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { IAddressClient } from "@/types/address";
import { saveAddress } from "@/lib/actions/address.actions";
import { FiPlus, FiCheck, FiMapPin } from "react-icons/fi";
import toast from "react-hot-toast";

const newAddressSchema = z.object({
    label: z.string().min(1).max(30),
    houseNo: z.string().min(1, "House number is required"),
    street: z.string().min(3, "Street is required"),
    city: z.string().min(2, "City is required"),
    phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, "Invalid phone"),
});

type NewAddressForm = z.infer<typeof newAddressSchema>;

interface Props {
    savedAddresses: IAddressClient[];
    selectedAddressId: string | null;
    onSelect: (formatted: string, id: string) => void;
}

// Formats address object into a single string stored on the order
function formatAddress(a: IAddressClient | NewAddressForm): string {
    const addr = a as Record<string, string | undefined>;
    const postalPart = addr.postalCode ? ` ${addr.postalCode}` : "";
    return `${addr.street}, ${addr.city}${postalPart} | ${addr.phone}`;
}

export default function AddressSelector({
    savedAddresses,
    selectedAddressId,
    onSelect,
}: Props) {
    const [showNewForm, setShowNewForm] = useState(savedAddresses.length === 0);
    const [addresses, setAddresses] = useState(savedAddresses);
    const [saving, setSaving] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<NewAddressForm>({
        resolver: zodResolver(newAddressSchema),
        defaultValues: { label: "Home" },
    });

    const onSaveNew = async (data: NewAddressForm) => {
        setSaving(true);
        const result = await saveAddress(data);
        setSaving(false);

        if (result.success && result.data) {
            // Add to local list and auto-select the new address
            setAddresses((prev) => [...prev, result.data!]); // Use ! since we already checked result.data
            onSelect(formatAddress(result.data!), result.data!._id);
            setShowNewForm(false);
            reset();
        } else {
            toast.error(result.message || "Failed to save address");
        }
    };

    return (
        <div className="space-y-3">
            <h3 className="font-semibold text-lg flex items-center gap-2">
                <FiMapPin className="text-primary" />
                Delivery Address
            </h3>

            {/* Saved addresses list */}
            {addresses.map((addr) => (
                <button
                    key={addr._id}
                    type="button"
                    onClick={() => onSelect(formatAddress(addr), addr._id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors
            ${selectedAddressId === addr._id
                            ? "border-primary bg-primary/10"
                            : "border-neutral-700 bg-neutral-800/50 hover:border-neutral-500"
                        }`}
                >
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                                {addr.label}
                            </span>
                            <p className="text-sm mt-0.5">{addr.houseNo}</p>
                            <p className="text-sm mt-0.5">{addr.street}</p>
                            <p className="text-sm text-neutral-400">
                                {addr.city}
                            </p>
                            <p className="text-sm text-neutral-400">{addr.phone}</p>
                        </div>
                        {selectedAddressId === addr._id && (
                            <FiCheck className="w-5 h-5 text-primary shrink-0 mt-1" />
                        )}
                    </div>
                </button>
            ))}

            {/* Add new address toggle */}
            {!showNewForm ? (
                <button
                    type="button"
                    onClick={() => setShowNewForm(true)}
                    className="w-full flex items-center justify-center gap-2 p-3 rounded-xl 
            border border-dashed border-neutral-600 text-neutral-400 
            hover:border-primary hover:text-primary transition-colors text-sm"
                >
                    <FiPlus className="w-4 h-4" />
                    Add new address
                </button>
            ) : (
                // New address form
                <form
                    onSubmit={handleSubmit(onSaveNew)}
                    className="p-4 rounded-xl border border-neutral-700 bg-neutral-800/50 space-y-3"
                >
                    <p className="font-medium text-sm text-neutral-300">New address</p>

                    {/* Label */}
                    <div>
                        <select
                            {...register("label")}
                            className="w-full bg-neutral-700 border border-neutral-600 rounded-lg 
                px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
                        >
                            <option>Home</option>
                            <option>Work</option>
                            <option>Other</option>
                        </select>
                    </div>
                    {/* House Number */}
                    <div>
                        <input
                            {...register("houseNo")}
                            placeholder="House Number"
                            className="w-full bg-neutral-700 border border-neutral-600 rounded-lg 
                px-3 py-2.5 text-sm placeholder-neutral-500 focus:outline-none 
                focus:border-primary"
                        />
                        {errors.houseNo && (
                            <p className="text-xs text-red-400 mt-1">{errors.houseNo.message}</p>
                        )}
                    </div>



                    {/* Street */}
                    <div>
                        <input
                            {...register("street")}
                            placeholder="Street address"
                            className="w-full bg-neutral-700 border border-neutral-600 rounded-lg 
                px-3 py-2.5 text-sm placeholder-neutral-500 focus:outline-none 
                focus:border-primary"
                        />
                        {errors.street && (
                            <p className="text-xs text-red-400 mt-1">{errors.street.message}</p>
                        )}
                    </div>

                    {/* City + Postal */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <input
                                {...register("city")}
                                placeholder="City"
                                className="w-full bg-neutral-700 border border-neutral-600 rounded-lg 
                  px-3 py-2.5 text-sm placeholder-neutral-500 focus:outline-none 
                  focus:border-primary"
                            />
                            {errors.city && (
                                <p className="text-xs text-red-400 mt-1">{errors.city.message}</p>
                            )}
                        </div>

                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            {...register("phone")}
                            placeholder="Phone number"
                            className="w-full bg-neutral-700 border border-neutral-600 rounded-lg 
                px-3 py-2.5 text-sm placeholder-neutral-500 focus:outline-none 
                focus:border-primary"
                        />
                        {errors.phone && (
                            <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex-1 bg-primary hover:bg-primary/75 disabled:opacity-50 
                text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
                        >
                            {saving ? "Saving..." : "Save & use this address"}
                        </button>
                        {addresses.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setShowNewForm(false)}
                                className="px-4 bg-neutral-700 hover:bg-neutral-600 text-sm 
                  rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
}