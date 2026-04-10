"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { IAddressClient } from "@/types/address";
import { saveAddress } from "@/lib/actions/address.actions";
import { FiPlus, FiCheck, FiMapPin, FiX } from "react-icons/fi";
import toast from "react-hot-toast";

const newAddressSchema = z.object({
    label: z.string().min(1).max(30),
    houseNo: z.string().min(1, "House number is required"),
    street: z.string().min(3, "Street is required"),
    city: z.string().min(2, "City is required"),
    phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, "Invalid phone number"),
});

type NewAddressForm = z.infer<typeof newAddressSchema>;

interface Props {
    savedAddresses: IAddressClient[];
    selectedAddressId: string | null;
    onSelect: (formatted: string, id: string) => void;
}

function formatAddress(a: IAddressClient | NewAddressForm): string {
    const addr = a as Record<string, string | undefined>;
    return `${addr.houseNo}, ${addr.street}, ${addr.city} | ${addr.phone}`;
}

// Shared input class
const inputCls = `
    w-full bg-neutral-900 border border-white/8 hover:border-white/15
    focus:border-primary/60 rounded-xl px-4 py-3 text-white text-sm
    placeholder:text-neutral-600 outline-none transition-colors duration-200
`;

export default function AddressSelector({ savedAddresses, selectedAddressId, onSelect }: Props) {
    const [showNewForm, setShowNewForm] = useState(savedAddresses.length === 0);
    const [addresses, setAddresses] = useState(savedAddresses);
    const [saving, setSaving] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm<NewAddressForm>({
        resolver: zodResolver(newAddressSchema),
        defaultValues: { label: "Home" },
    });

    const onSaveNew = async (data: NewAddressForm) => {
        setSaving(true);
        const result = await saveAddress(data);
        setSaving(false);

        if (result.success && result.data) {
            setAddresses((prev) => [...prev, result.data!]);
            onSelect(formatAddress(result.data!), result.data!._id);
            setShowNewForm(false);
            reset();
        } else {
            toast.error(result.message || "Failed to save address");
        }
    };

    return (
        <div className="space-y-3">

            {/* Section label */}
            <div className="flex items-center gap-2 pb-1">
                <FiMapPin className="w-4 h-4 text-primary" />
                <h3
                    className="font-black uppercase tracking-wider text-white text-sm"
                    style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                    Delivery Address
                </h3>
            </div>

            {/* Saved address cards */}
            {addresses.map((addr) => {
                const isSelected = selectedAddressId === addr._id;
                return (
                    <motion.button
                        key={addr._id}
                        type="button"
                        onClick={() => onSelect(formatAddress(addr), addr._id)}
                        whileTap={{ scale: 0.99 }}
                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-200
                            ${isSelected
                                ? "border-primary/50 bg-primary/8 shadow-[0_0_20px_-8px_--theme(--color-primary/30)]"
                                : "border-white/5 bg-neutral-900 hover:border-white/10"
                            }`}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex gap-3 items-start">
                                {/* Address type dot */}
                                <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${isSelected ? "bg-primary" : "bg-neutral-600"} transition-colors`} />
                                <div>
                                    <span
                                        className={`text-[10px] font-black uppercase tracking-widest ${isSelected ? "text-primary" : "text-neutral-500"}`}
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        {addr.label}
                                    </span>
                                    <p className="text-white text-sm font-medium mt-0.5">{addr.houseNo}, {addr.street}</p>
                                    <p className="text-neutral-500 text-xs mt-0.5">{addr.city}</p>
                                    <p className="text-neutral-500 text-xs">{addr.phone}</p>
                                </div>
                            </div>

                            {isSelected && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                    className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0"
                                >
                                    <FiCheck className="w-3.5 h-3.5 text-black" />
                                </motion.div>
                            )}
                        </div>
                    </motion.button>
                );
            })}

            {/* Add new — toggle button */}
            <AnimatePresence mode="wait">
                {!showNewForm ? (
                    <motion.button
                        key="add-btn"
                        type="button"
                        onClick={() => setShowNewForm(true)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl
                                   border border-dashed border-white/10 hover:border-primary/40
                                   text-neutral-500 hover:text-primary
                                   text-xs uppercase tracking-widest font-semibold
                                   transition-colors duration-200"
                    >
                        <FiPlus className="w-3.5 h-3.5" />
                        Add new address
                    </motion.button>
                ) : (
                    /* New address form */
                    <motion.form
                        key="add-form"
                        onSubmit={handleSubmit(onSaveNew)}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-neutral-900 border border-white/8 rounded-2xl p-4 space-y-3"
                    >
                        {/* Form header */}
                        <div className="flex items-center justify-between mb-1">
                            <p
                                className="text-xs font-black uppercase tracking-widest text-white"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                New Address
                            </p>
                            {addresses.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => setShowNewForm(false)}
                                    className="w-6 h-6 rounded-lg bg-neutral-800 border border-white/5
                                               flex items-center justify-center
                                               text-neutral-500 hover:text-white transition-colors"
                                >
                                    <FiX className="w-3 h-3" />
                                </button>
                            )}
                        </div>

                        {/* Label select */}
                        <select
                            {...register("label")}
                            className={inputCls + " cursor-pointer"}
                        >
                            <option value="Home">🏠 Home</option>
                            <option value="Work">💼 Work</option>
                            <option value="Other">📍 Other</option>
                        </select>

                        {/* House no */}
                        <div>
                            <input {...register("houseNo")} placeholder="House / Flat number" className={inputCls} />
                            {errors.houseNo && <p className="text-red-400 text-[11px] mt-1.5 pl-1">{errors.houseNo.message}</p>}
                        </div>

                        {/* Street */}
                        <div>
                            <input {...register("street")} placeholder="Street address" className={inputCls} />
                            {errors.street && <p className="text-red-400 text-[11px] mt-1.5 pl-1">{errors.street.message}</p>}
                        </div>

                        {/* City */}
                        <div>
                            <input {...register("city")} placeholder="City" className={inputCls} />
                            {errors.city && <p className="text-red-400 text-[11px] mt-1.5 pl-1">{errors.city.message}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                            <input {...register("phone")} placeholder="Phone number" className={inputCls} />
                            {errors.phone && <p className="text-red-400 text-[11px] mt-1.5 pl-1">{errors.phone.message}</p>}
                        </div>

                        {/* Submit */}
                        <motion.button
                            type="submit"
                            disabled={saving}
                            whileTap={{ scale: 0.97 }}
                            className="w-full bg-primary hover:bg-white disabled:opacity-40
                                       text-black font-black uppercase tracking-wider text-xs
                                       py-3.5 rounded-xl transition-colors duration-200 mt-1"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {saving ? "Saving…" : "Save & Use This Address"}
                        </motion.button>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
}