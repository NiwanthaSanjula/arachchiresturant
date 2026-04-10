"use client"

import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginInput, loginSchema } from "@/lib/validation";
import Image from "next/image";
import { useForm } from "react-hook-form"
import { MdLock, MdMail, MdVisibility, MdVisibilityOff } from "react-icons/md";
import { FaGoogle } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

// app/(auth)/login/page.tsx
export default function Login() {
    const router = useRouter();
    const searchParams = useSearchParams();

    //If user was redirected here from a protected page, go back there after login
    const callbackUrl = searchParams.get("callbackUrl") || "/";

    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema)
    })

    // Handle credential login__________________________________________________________________________________________
    const onSubmit = async (data: LoginInput) => {
        setServerError(null); // Clear any previous error

        try {
            const result = await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false, // Don't auto redirect
            });

            if (result?.error) {
                // NextAuth passs error message back through result.error
                setServerError("Invalid email or password. Please try again.");
                return;
            }

            // Success - go to the page they came from (or home)
            router.push(callbackUrl);
            router.refresh(); // Refresh to update session state in navbar, etc.
        } catch (error) {
            console.error(error);
            setServerError("Failed to sign in. Please try again.");
        }
    }

    // Handle Google login_______________________________________________________________________________________________
    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true);
        try {
            await signIn("google", { callbackUrl });
        } catch (error) {
            console.error(error);
            setServerError("Failed to sign in with Google. Please try again.");
        } finally {
            setIsGoogleLoading(false);
        }
    }

    return (

        <div className="flex flex-col md:flex-row w-full border border-neutral-700 rounded-xl overflow-hidden shadow-lg shadow-black/50">

            {/* Left side image */}
            <div className="hidden md:block relative md:w-1/2 flex-1 min-h-[600px] overflow-hidden">
                <Image
                    src="/AuthSide.png"
                    alt="AuthSide"
                    fill
                    priority
                    quality={100}
                    sizes="50vw"
                    className="object-cover hover:scale-110 transition-transform duration-700"
                />
            </div>

            {/* Right side form */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-6">

                {/* Header*/}
                <div className="w-full flex flex-col items-center">
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="relative w-30 md:w-40 h-30 md:h-40"
                    >
                        <Image
                            src="/logoV1.jpg"
                            alt="Logo"
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 120px, 160px"
                        />
                    </motion.div>

                    <motion.h1
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="font-oswald text-primary text-xl md:text-2xl uppercase tracking-wide font-bold"
                    >
                        Welcome back
                    </motion.h1>
                    <p className="text-sm text-neutral-400">Sign in to your account</p>
                </div>

                {/* Display server error */}
                <AnimatePresence>
                    {serverError && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="mt-4 w-full"
                        >
                            <p className="text-sm text-red-500">{serverError}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-2 w-full space-y-3 ">

                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <MdMail size={16} className="text-primary" />

                            <label className="block text-sm font-medium">
                                Email
                            </label>
                        </div>
                        <Input
                            {...register("email")}
                            type="text"
                            id="email"
                            placeholder="enter your email address"
                        />
                        {/* Show validation error if email is invalid*/}
                        {errors.email && (
                            <span className="mt-1 text-sm text-red-500">{errors.email.message}</span>
                        )}

                    </div>

                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <MdLock size={16} className="text-primary" />

                            <label className="block text-sm font-medium">
                                Password
                            </label>
                        </div>

                        <div className="relative">
                            <Input
                                {...register("password")}
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="********"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                            >
                                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                            </button>
                        </div>

                        {/* Show validation error if email is invalid*/}
                        {errors.password && (
                            <span className="mt-1 text-sm text-red-500">{errors.password.message}</span>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 hover:bg-primary/75 transition-colors mt-2"
                    >
                        {isSubmitting ?
                            (
                                <div className="flex items-center gap-2"> <Spinner /> Signing in...</div>
                            ) : (
                                "Sign in"
                            )
                        }
                    </Button>
                </form>

                {/** Divider */}
                <div className="relative mt-6 flex flex-col items-center">
                    <Image
                        src="/divider.png"
                        alt="divider"
                        width={250}
                        height={10}
                    />

                    <p className="text-sm text-neutral-400 mt-2">or continue with</p>
                </div>

                {/* Google login */}
                <button
                    onClick={handleGoogleSignIn}
                    disabled={isGoogleLoading}
                    className="flex items-center justify-center gap-2 text-sm bg-transparent border border-neutral-600 text-neutral-400 w-full mt-4 rounded-md py-2 hover:bg-neutral-600/50"
                >
                    <FaGoogle size={18} className="text-primary" />
                    {isGoogleLoading
                        ? <div className="flex items-center gap-2">
                            <Spinner />
                            <span className="ml-2">Redirecting...</span>
                        </div>
                        : "Sign in with Google"}
                </button>

                {/** Link to register */}
                <p className="text-center text-gray-400 text-sm mt-6">
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="text-primary hover:text-primary/75 font-medium">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    )
}