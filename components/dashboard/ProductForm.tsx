"use client";

import { useState, useTransition } from "react";
import { useForm, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
import { motion } from "framer-motion";
import { createProduct, updateProduct, ProductFormInput } from "@/lib/actions/admin.actions";
import { FOOD_CATEGORIES } from "@/lib/constants";
import {
    FiUploadCloud, FiX, FiBold, FiItalic, FiList,
} from "react-icons/fi";
import { MdFormatListNumbered } from "react-icons/md";
import toast from "react-hot-toast";

const schema = z.object({
    name: z.string().min(2).max(100).trim(),
    slug: z.string().min(2).max(120).trim().toLowerCase(),
    description: z.string().min(10, "Description is required"),
    price: z.coerce.number().positive("Price must be positive"),
    discountPrice: z.coerce.number().min(0).default(0),
    category: z.string().min(1, "Category is required"),
    image: z.string().url("Please upload an image"),
    portion: z.coerce.number().int().positive().default(1),
    isFeatured: z.boolean().default(false),
    available: z.boolean().default(true),
});

type FormValues = z.infer<typeof schema>;

interface ExistingProduct {
    _id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discountPrice: number;
    category: string;
    image: string;
    portion: number;
    isFeatured: boolean;
    available: boolean;
}

interface Props {
    product?: ExistingProduct;
    onClose: () => void;
    onSaved: () => void;
}


// Shared input style
const inputCls = `w-full bg-neutral-800 border border-white/8 hover:border-white/15
    focus:border-primary/60 rounded-xl px-4 py-3 text-white text-sm
    placeholder:text-neutral-600 outline-none transition-colors duration-200`;

export default function ProductForm({ product, onClose, onSaved }: Props) {
    const isEdit = !!product;
    const [imageUrl, setImageUrl] = useState<string>(product?.image ?? "");
    const [isPending, startTransition] = useTransition();

    const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormValues>({
        resolver: zodResolver(schema) as Resolver<FormValues>,
        defaultValues: {
            name: product?.name ?? "",
            slug: product?.slug ?? "",
            description: product?.description ?? "",
            price: product?.price ?? 0,
            discountPrice: product?.discountPrice ?? 0,
            category: product?.category ?? "",
            image: product?.image ?? "",
            portion: product?.portion ?? 1,
            isFeatured: product?.isFeatured ?? false,
            available: product?.available ?? true,
        },
    });

    // ── Tiptap editor ──────────────────────────────────────────────
    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Describe the dish — ingredients, taste, cooking style…",
            }),
        ],
        content: product?.description ?? "",
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: "min-h-[140px] outline-none text-sm text-neutral-300 leading-relaxed prose prose-invert prose-sm max-w-none",
            },
        },
        onUpdate: ({ editor }) => {
            // Store plain text for Zod validation (min length check)
            setValue("description", editor.getText(), { shouldValidate: true });
        },
    });

    const getDescriptionHTML = () => editor?.getHTML() ?? "";

    // ── Auto slug ─────────────────────────────────────────────────
    const generateSlug = (name: string) => {
        setValue("slug", name.toLowerCase().trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
        );
    };

    // ── Submit ────────────────────────────────────────────────────
    const onSubmit = (data: FormValues) => {
        startTransition(async () => {
            const payload = { ...data, description: getDescriptionHTML() } as ProductFormInput;
            const result = isEdit
                ? await updateProduct(product._id, payload)
                : await createProduct(payload);

            if (result.success) {
                toast.success(result.message ?? "Saved!");
                onSaved();
                onClose();
            } else {
                toast.error(result.message ?? "Failed");
            }
        });
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm
                        flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-neutral-900 border border-white/10 rounded-3xl
                           w-full max-w-2xl max-h-[92vh] overflow-y-auto"
            >
                {/* Sticky header */}
                <div className="sticky top-0 z-10 bg-neutral-900 border-b border-white/5
                                px-6 py-4 flex items-center justify-between rounded-t-3xl">
                    <div>
                        <p className="text-[9px] text-neutral-600 uppercase tracking-[0.4em] mb-0.5">
                            {isEdit ? "Editing" : "New Item"}
                        </p>
                        <h2
                            className="text-xl font-black text-white uppercase leading-none"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {isEdit ? "Edit Product" : "Add Product"}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-xl bg-neutral-800 border border-white/5
                                   flex items-center justify-center
                                   text-neutral-500 hover:text-white transition-colors"
                    >
                        <FiX className="w-4 h-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">

                    {/* ── Image upload ── */}
                    <div>
                        <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">
                            Product Image
                        </label>
                        {imageUrl ? (
                            <div className="relative h-44 rounded-2xl overflow-hidden bg-neutral-800 group">
                                <Image src={imageUrl} alt="Product" fill className="object-cover" />
                                <button
                                    type="button"
                                    onClick={() => { setImageUrl(""); setValue("image", ""); }}
                                    className="absolute top-3 right-3 bg-black/60 hover:bg-red-500
                                               text-white p-1.5 rounded-lg transition-colors"
                                >
                                    <FiX className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <CldUploadWidget
                                uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                                onSuccess={(result) => {
                                    const info = result.info as { secure_url?: string } | undefined;
                                    const url = info?.secure_url;
                                    if (url) {
                                        setImageUrl(url);
                                        setValue("image", url, { shouldValidate: true });
                                    }
                                }}
                            >
                                {({ open }) => (
                                    <button
                                        type="button"
                                        onClick={() => open()}
                                        className="w-full h-44 border-2 border-dashed border-neutral-700
                                                   hover:border-primary rounded-2xl flex flex-col items-center
                                                   justify-center gap-3 text-neutral-500 hover:text-primary
                                                   transition-colors group"
                                    >
                                        <FiUploadCloud className="w-8 h-8 group-hover:scale-110 transition-transform" />
                                        <div className="text-center">
                                            <p className="text-sm font-semibold">Click to upload</p>
                                            <p className="text-xs text-neutral-700 mt-0.5">PNG, JPG, WEBP — Max 10MB</p>
                                        </div>
                                    </button>
                                )}
                            </CldUploadWidget>
                        )}
                        {errors.image && <p className="text-red-400 text-xs mt-1.5">{errors.image.message}</p>}
                    </div>

                    {/* ── Name + Slug ── */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">Name</label>
                            <input
                                {...register("name")}
                                onChange={(e) => { register("name").onChange(e); if (!isEdit) generateSlug(e.target.value); }}
                                placeholder="Classic Burger"
                                className={inputCls}
                            />
                            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">Slug</label>
                            <input
                                {...register("slug")}
                                placeholder="classic-burger"
                                className={inputCls + " font-mono"}
                            />
                            {errors.slug && <p className="text-red-400 text-xs mt-1">{errors.slug.message}</p>}
                        </div>
                    </div>

                    {/* ── Rich text description ── */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest">Description</label>
                        </div>

                        {/* Toolbar */}
                        <div className="flex items-center gap-1 px-3 py-2 bg-neutral-800
                                        border border-white/8 border-b-0 rounded-t-xl">
                            {[
                                { icon: <FiBold className="w-3.5 h-3.5" />, action: () => editor?.chain().focus().toggleBold().run(), active: editor?.isActive("bold") },
                                { icon: <FiItalic className="w-3.5 h-3.5" />, action: () => editor?.chain().focus().toggleItalic().run(), active: editor?.isActive("italic") },
                                { icon: <FiList className="w-3.5 h-3.5" />, action: () => editor?.chain().focus().toggleBulletList().run(), active: editor?.isActive("bulletList") },
                                { icon: <MdFormatListNumbered className="w-3.5 h-3.5" />, action: () => editor?.chain().focus().toggleOrderedList().run(), active: editor?.isActive("orderedList") },
                            ].map((btn, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={btn.action}
                                    className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors
                                                ${btn.active
                                            ? "bg-primary text-black"
                                            : "text-neutral-500 hover:text-white hover:bg-white/8"
                                        }`}
                                >
                                    {btn.icon}
                                </button>
                            ))}
                            <div className="h-4 w-px bg-white/8 mx-1" />
                            <span className="text-[9px] text-neutral-600 uppercase tracking-widest ml-1">
                                Rich text
                            </span>
                        </div>

                        {/* Editor area */}
                        <div className="bg-neutral-800 border border-white/8 rounded-b-xl
                                        px-4 py-3 focus-within:border-primary/60 transition-colors">
                            <EditorContent editor={editor} />
                        </div>
                        {errors.description && (
                            <p className="text-red-400 text-xs mt-1.5">{errors.description.message}</p>
                        )}
                    </div>

                    {/* ── Price / Discount / Category / Portion ── */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">Price (Rs.)</label>
                            <input {...register("price")} type="number" step="1" placeholder="1200" className={inputCls} />
                            {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price.message}</p>}
                        </div>
                        <div>
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">Discount Price</label>
                            <input {...register("discountPrice")} type="number" step="1" placeholder="0 = none" className={inputCls} />
                        </div>
                        <div>
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">Category</label>
                            <select {...register("category")} className={inputCls + " cursor-pointer"}>
                                <option value="">Select…</option>
                                {FOOD_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category.message}</p>}
                        </div>
                        <div>
                            <label className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2 block">Serves</label>
                            <input {...register("portion")} type="number" min="1" placeholder="1" className={inputCls} />
                        </div>
                    </div>

                    {/* ── Toggles ── */}
                    <div className="flex items-center gap-4 pt-1">
                        {(["available", "isFeatured"] as const).map((field) => (
                            <label key={field} className="flex items-center gap-2.5 cursor-pointer group">
                                <input
                                    {...register(field)}
                                    type="checkbox"
                                    className="w-4 h-4 accent-primary cursor-pointer"
                                />
                                <span className="text-xs text-neutral-400 group-hover:text-white transition-colors capitalize">
                                    {field === "isFeatured" ? "Featured" : "Available"}
                                </span>
                            </label>
                        ))}
                    </div>

                    {/* ── Submit ── */}
                    <div className="flex gap-3 pt-2">
                        <motion.button
                            type="submit"
                            disabled={isPending}
                            whileTap={{ scale: 0.97 }}
                            className="flex-1 bg-primary hover:bg-white disabled:opacity-50
                                       text-black font-black uppercase tracking-wider text-sm
                                       py-3.5 rounded-xl transition-colors"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {isPending ? "Saving…" : isEdit ? "Update Product" : "Create Product"}
                        </motion.button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 bg-neutral-800 hover:bg-neutral-700 border border-white/5
                                       text-neutral-400 hover:text-white text-sm rounded-xl transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}