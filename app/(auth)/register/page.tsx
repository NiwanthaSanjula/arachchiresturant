"use client"

import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "@/lib/validation";
import Image from "next/image";
import { useForm } from "react-hook-form"
import { MdLock, MdMail, MdPerson } from "react-icons/md";
import { FaGoogle } from "react-icons/fa";
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import Link from "next/link";
import z from "zod";
import { registerAction } from "@/lib/actions/auth.actions";

// The form uses the full schema including confirmPassword for client-side matching
type RegisterFormValues = z.infer<typeof registerSchema>


export default function Register() {
    const router = useRouter();

    const [serverError, setServerError] = useState<string | null>(null);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit = async (data: RegisterFormValues) => {
        setServerError(null);

        // Call the server action
        const result = await registerAction({
            name: data.name,
            email: data.email,
            password: data.password,
            confirmPassword: data.confirmPassword
        })

        // Handle failure
        if (!result.success) {
            // If server sent a field-level error(e.g.email taken)
            // push it into react-hook-form so it shows under the right input
            if (result.errors?.email) {
                setError("email", { message: result.errors.email[0] });
                return;
            }
            if (result.errors?.name) {
                setError("name", { message: result.errors.name[0] });
                return;
            }
            // Fallback: show general error banner
            setServerError(result.message || "Something went wrong. Please try again.");
            return;
        }

        // Registration succeeded -> auto sign them in
        // we sue sihgnIn() from next-auth/react here (client-side)
        // because we need set the session cookie in the browser
        const signInResult = await signIn("credentials", {
            email: data.email,
            password: data.password,
            redirect: false
        })

        if (signInResult?.error) {
            // Created account but auto-login failed - send to login with message
            router.push("/login?registered=true");
            return;
        }

        // Fully logged in -> go home
        router.push("/");
        router.refresh(); // force Navbar to re-read the session
    };

    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true);
        try {
            await signIn("google", {
                callbackUrl: "/"
            })
        } catch {
            setServerError("Something went wrong. Please try again.");
        } finally {
            setIsGoogleLoading(false);
        }
    };

    return (

        <div className="flex flex-col md:flex-row w-full border border-neutral-700 rounded-xl overflow-hidden shadow-lg shadow-black/50">

            {/* Right side form */}
            <div className="w-full  md:w-1/2 flex flex-col items-center justify-center p-6">
                {/* Header*/}
                <div className="w-full flex flex-col items-center">
                    <div className="md:hidden relative w-20 md:w-30 h-20 md:h-30">
                        <Image
                            src="/logoV1.jpg"
                            alt="Logo"
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 120px, 160px"
                        />
                    </div>
                    <h1 className="font-oswald text-primary text-xl md:text-2xl uppercase tracking-wide font-bold">
                        Create an account
                    </h1>
                    <p className="text-sm text-neutral-400">Join us today</p>
                </div>

                {/* Genral server error banner */}
                {serverError && (
                    <div className="w-full mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                        {serverError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="mt-2 w-full space-y-3">

                    {/* Name */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <MdPerson size={16} className="text-primary" />
                            <label className="block text-sm font-medium">Name</label>
                        </div>
                        <Input
                            {...register("name")}
                            type="text"
                            id="name"
                            placeholder="Enter your name"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <MdMail size={16} className="text-primary" />
                            <label className="block text-sm font-medium">Email</label>
                        </div>
                        <Input
                            {...register("email")}
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <MdLock size={16} className="text-primary" />
                            <label className="block text-sm font-medium">Password</label>
                        </div>

                        <div className="relative">
                            <Input
                                {...register("password")}
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Enter your password"
                            />

                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword
                                    ? <MdVisibilityOff className="text-neutral-400" />
                                    : <MdVisibility className="text-neutral-400" />
                                }
                            </button>

                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <MdLock size={16} className="text-primary" />
                            <label className="block text-sm font-medium">Confirm Password</label>
                        </div>
                        <div className="relative">
                            <Input
                                {...register("confirmPassword")}
                                type={showConfirmPassword ? "text" : "password"}
                                id="confirmPassword"
                                placeholder="Repeat your password"
                            />

                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword
                                    ? <MdVisibilityOff className="text-neutral-400" />
                                    : <MdVisibility className="text-neutral-400" />
                                }
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 hover:bg-primary/75 transition-colors mt-2"
                    >
                        {isSubmitting
                            ? <div className="flex items-center gap-2"> <Spinner /> Creating account</div>
                            : "Create Account"
                        }
                    </Button>

                </form>

                {/** Divider */}
                <div className="relative mt-4 flex flex-col items-center">
                    <Image
                        src="/divider.png"
                        alt="divider"
                        width={250}
                        height={10}
                        style={{ height: "auto" }}
                    />

                    <p className="text-sm text-neutral-400 mt-2">or continue with</p>
                </div>

                {/* Google login */}
                <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isGoogleLoading}
                    className="flex items-center justify-center gap-2 text-sm bg-transparent border border-neutral-600 text-neutral-400 w-full mt-4 rounded-md py-2 hover:bg-neutral-600/50"
                >
                    <FaGoogle size={18} className="text-primary" />
                    {isGoogleLoading
                        ? <div className="flex items-center gap-2"> <Spinner /> Creating account</div>
                        : "Continue with Google"
                    }
                </button>


                {/** Link to register */}
                <p className="text-center text-gray-400 text-sm mt-4">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary hover:text-primary/75 font-medium">
                        Login here
                    </Link>
                </p>
            </div>

            {/* Left side image */}
            <div className="hidden md:block relative md:w-1/2 flex-1 min-h-[600px] overflow-hidden ">
                <Image
                    src="/AuthSide.png"
                    alt="AuthSide"
                    fill
                    priority
                    quality={100}
                    sizes="50vw"
                    className="object-cover hover:scale-110 transition-transform duration-700 ease-in-out"
                />
            </div>
        </div>
    )
}