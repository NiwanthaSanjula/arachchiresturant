import Image from "next/image";

// app/(auth)/login/page.tsx
export default function Login() {
    return (

        <div className="flex flex-col md:flex-row w-full border border-neutral-700 rounded-xl overflow-hidden shadow-lg shadow-black/50">

            {/* Left side image */}
            <div className="hidden md:block relative md:w-1/2 flex-1 min-h-[600px] ">
                <Image
                    src="/AuthSide.png"
                    alt="AuthSide"
                    fill
                    priority
                    quality={100}
                    sizes="50vw"
                    className="object-cover"
                />
            </div>

            <div className="w-1/2 flex items-center justify-center p-6">
                {/* Header*/}
                <div className="w-full flex flex-col gap-2 items-center">
                    <div className="relative w-40 h-40">
                        <Image
                            src="/logoV1.jpg"
                            alt="Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <h1 className="font-oswald text-2xl md:text-3xl uppercase tracking-wide font-medium">Welcome back</h1>
                    <p className="text-sm text-neutral-400">Sign in to your account</p>
                </div>

                <form className="mt-4">

                </form>
            </div>
        </div>
    )
}